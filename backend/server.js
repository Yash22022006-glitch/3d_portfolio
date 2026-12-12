import express from "express";
import cors from "cors";
import { createServer } from "node:http";
import { randomUUID } from "node:crypto";
import { Server } from "socket.io";

const app = express();
const httpServer = createServer(app);
const port = Number(process.env.PORT || 10000);
const frontendUrl = process.env.FRONTEND_URL || "";

const allowedOrigins = frontendUrl
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }
    callback(new Error("Origin not allowed"));
  },
}));
app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "portfolio-realtime-backend" });
});

const io = new Server(httpServer, {
  cors: {
    origin: allowedOrigins.length > 0 ? allowedOrigins : true,
    methods: ["GET", "POST"],
  },
  transports: ["websocket", "polling"],
});

const users = new Map();
const messages = [];
const reactions = new Map();
const keyboardCounts = new Map();
const sendWindows = new Map();

function nowIso() {
  return new Date().toISOString();
}

function sanitizeText(value, maxLength) {
  if (typeof value !== "string") return "";
  return value.replace(/\0/g, "").trim().slice(0, maxLength);
}

function publicUser(socket) {
  const sessionId = socket.data.sessionId;
  const stored = users.get(sessionId) || {};
  return {
    id: sessionId,
    socketId: socket.id,
    name: stored.name || "Guest",
    avatar: stored.avatar || "https://api.dicebear.com/9.x/notionists/svg?seed=Guest",
    color: stored.color || "#93c5fd",
    isOnline: true,
    location: stored.location || "Unknown",
    flag: stored.flag || "??",
    deviceType: socket.data.deviceType,
    lastSeen: nowIso(),
    createdAt: stored.createdAt || nowIso(),
    isAdmin: Boolean(stored.isAdmin),
  };
}

function emitUsers() {
  const online = new Map();
  for (const socket of io.sockets.sockets.values()) {
    online.set(socket.data.sessionId, publicUser(socket));
  }
  io.emit("users-updated", [...online.values()]);
}

function getReactionList(messageId) {
  return reactions.get(String(messageId)) || [];
}

function emitReactions() {
  io.emit("reactions-init", Object.fromEntries(
    [...reactions.entries()].filter(([, value]) => value.length > 0),
  ));
}

io.on("connection", (socket) => {
  socket.data.sessionId = sanitizeText(
    socket.handshake.auth?.sessionId,
    128,
  ) || randomUUID();
  socket.data.deviceType = socket.handshake.auth?.deviceType;

  socket.emit("session", { sessionId: socket.data.sessionId });
  emitUsers();

  socket.on("update-user", (data = {}) => {
    const sessionId = socket.data.sessionId;
    const previous = users.get(sessionId) || {};
    users.set(sessionId, {
      ...previous,
      name: sanitizeText(data.username, 40) || previous.name || "Guest",
      avatar: sanitizeText(data.avatar, 500) || previous.avatar,
      color: sanitizeText(data.color, 20) || previous.color,
      location: previous.location,
      flag: previous.flag,
      createdAt: previous.createdAt || nowIso(),
    });
    emitUsers();
  });

  socket.on("cursor-change", (data = {}) => {
    socket.broadcast.emit("cursor-changed", {
      pos: data.pos || { x: 0, y: 0 },
      socketId: socket.id,
    });
  });

  socket.on("typing-send", (data = {}) => {
    socket.broadcast.emit("typing-receive", {
      socketId: socket.id,
      username: sanitizeText(data.username, 40) || "Guest",
      isTyping: true,
    });
  });

  socket.on("msgs-fetch-init", () => {
    socket.emit("msgs-receive-init", messages.slice(-50));
  });

  socket.on("msgs-fetch-history", (data = {}) => {
    const before = Number(data.before);
    const index = Number.isFinite(before)
      ? messages.findIndex((message) => Number(message.id) < before)
      : -1;
    const start = index >= 0 ? index : 0;
    const page = messages.slice(Math.max(0, start - 50), start);
    socket.emit("msgs-receive-history", {
      messages: page,
      hasMore: start > 50,
      reactions: Object.fromEntries(reactions.entries()),
    });
  });

  socket.on("msg-send", (data = {}) => {
    const now = Date.now();
    const window = sendWindows.get(socket.data.sessionId);
    if (!window || now > window.resetAt) {
      sendWindows.set(socket.data.sessionId, { count: 1, resetAt: now + 60000 });
    } else {
      window.count += 1;
      if (window.count > 3) {
        socket.emit("warning", { message: "msg-send: Too many messages. Please wait." });
        return;
      }
    }

    const content = sanitizeText(data.content, 1000);
    if (!content) return;
    const stored = users.get(socket.data.sessionId) || {};
    const message = {
      id: String(Date.now()),
      sessionId: socket.data.sessionId,
      flag: stored.flag || "??",
      country: stored.location || "Unknown",
      username: stored.name || "Guest",
      avatar: stored.avatar || "https://api.dicebear.com/9.x/notionists/svg?seed=Guest",
      color: stored.color || "#93c5fd",
      content,
      createdAt: nowIso(),
      ...(data.replyTo ? { replyTo: data.replyTo } : {}),
    };
    messages.push(message);
    if (messages.length > 500) messages.shift();
    io.emit("msg-receive", message);
  });

  socket.on("msg-edit", (data = {}) => {
    const id = String(data.id || "");
    const content = sanitizeText(data.content, 1000);
    const message = messages.find((item) => item.id === id);
    if (!message || message.sessionId !== socket.data.sessionId || !content) return;
    message.content = content;
    message.editedAt = nowIso();
    io.emit("msg-update", { id, content, editedAt: message.editedAt });
  });

  socket.on("msg-delete", (data = {}) => {
    const id = String(data.id || "");
    const index = messages.findIndex((item) => item.id === id);
    if (index >= 0 && messages[index].sessionId === socket.data.sessionId) {
      messages.splice(index, 1);
      reactions.delete(id);
      io.emit("msg-delete", { id });
    }
  });

  socket.on("reaction-toggle", (data = {}) => {
    const messageId = String(data.messageId || "");
    const emoji = sanitizeText(data.emoji, 16);
    if (!messageId || !emoji) return;
    const list = getReactionList(messageId);
    const existing = list.find((item) => item.emoji === emoji);
    if (existing) {
      const index = existing.sessionIds.indexOf(socket.data.sessionId);
      if (index >= 0) existing.sessionIds.splice(index, 1);
      else existing.sessionIds.push(socket.data.sessionId);
      if (existing.sessionIds.length === 0) {
        const next = list.filter((item) => item.emoji !== emoji);
        if (next.length) reactions.set(messageId, next);
        else reactions.delete(messageId);
      } else {
        reactions.set(messageId, list);
      }
    } else {
      reactions.set(messageId, [...list, { emoji, sessionIds: [socket.data.sessionId] }]);
    }
    io.emit("reaction-update", {
      messageId,
      reactions: getReactionList(messageId),
    });
  });

  socket.on("confetti-send", (data = {}) => {
    socket.broadcast.emit("confetti-receive", {
      ...data,
      socketId: socket.id,
    });
  });

  socket.on("keyboard:press", (data = {}) => {
    const skill = sanitizeText(data.skill, 80);
    if (!skill) return;
    keyboardCounts.set(skill, (keyboardCounts.get(skill) || 0) + 1);
    io.emit("keyboard:count", { skill, count: keyboardCounts.get(skill) });
  });

  socket.on("keyboard:sync", () => {
    socket.emit("keyboard:counts", [...keyboardCounts.entries()].map(([skill, count]) => ({ skill, count })));
  });

  socket.on("game:ping", (ack) => {
    if (typeof ack === "function") ack();
  });
  socket.on("game:join", () => {
    io.emit("game:count", io.sockets.sockets.size);
  });
  socket.on("game:leave", () => {
    io.emit("game:count", Math.max(0, io.sockets.sockets.size - 1));
  });
  socket.on("game:ready", () => io.emit("game:count", io.sockets.sockets.size));
  socket.on("game:start", () => io.emit("game:count", io.sockets.sockets.size));
  socket.on("game:lobby", () => io.emit("game:count", io.sockets.sockets.size));
  socket.on("game:in", (data) => socket.broadcast.emit("game:snap", data));

  socket.on("admin-auth", (data = {}) => {
    const password = sanitizeText(data.password, 200);
    const valid = Boolean(process.env.ADMIN_PASSWORD) && password === process.env.ADMIN_PASSWORD;
    if (!valid) {
      socket.emit("warning", { message: "Invalid admin password." });
      return;
    }
    users.set(socket.data.sessionId, {
      ...(users.get(socket.data.sessionId) || {}),
      isAdmin: true,
    });
    emitUsers();
  });

  socket.on("disconnect", () => {
    emitUsers();
  });
});

httpServer.listen(port, "0.0.0.0", () => {
  console.log(`Realtime backend listening on port ${port}`);
});

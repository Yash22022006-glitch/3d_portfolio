import AceTernityLogo from "@/components/logos/aceternity";
import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight, ExternalLink, Link2, MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
const BASE_PATH = "/assets/projects-screenshots";

// Simple icon component using PNG from keyboard logos
const SkillIcon = ({ src, title, size = 24 }: { src: string; title?: string; size?: number }) => (
  <img
    src={src}
    alt={title}
    width={size}
    height={size}
    loading="lazy"
    className="object-contain"
    style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))" }}
  />
);

const ProjectsLinks = ({ live, repo }: { live?: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && live !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Visit Website
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {repo && repo !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            Github
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const skillIcon = (title: string, file: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <SkillIcon src={`/assets/keyboard/logos/${file}.png`} title={title} />,
});

const PROJECT_SKILLS = {
  python: skillIcon("Python", "python"),
  c: skillIcon("C", "c"),
  cpp: skillIcon("C++", "cpp"),
  js: skillIcon("JavaScript", "js"),
  sql: skillIcon("SQL", "sql"),
  react: skillIcon("React", "react"),
  html: skillIcon("HTML", "html"),
  css: skillIcon("CSS", "css"),
  nodejs: skillIcon("Node.js", "nodejs"),
  tensorflow: skillIcon("TensorFlow", "tensorflow"),
  pytorch: skillIcon("PyTorch", "pytorch"),
  sklearn: skillIcon("Scikit-learn", "sklearn"),
  opencv: skillIcon("OpenCV", "opencv"),
  yolo: skillIcon("YOLO", "yolo"),
  pandas: skillIcon("Pandas", "pandas"),
  numpy: skillIcon("NumPy", "numpy"),
  langchain: skillIcon("LangChain", "langchain"),
  huggingface: skillIcon("Hugging Face", "huggingface"),
  gemini: skillIcon("Gemini API", "gemini"),
  ollama: skillIcon("Ollama", "ollama"),
  git: skillIcon("Git", "git"),
  firebase: skillIcon("Firebase", "firebase"),
  onnx: skillIcon("ONNX", "onnx"),
  rnn: skillIcon("RNN", "rnn"),
  google_colab: skillIcon("Google Colab", "google_colab"),
  deep_learning: skillIcon("Deep Learning", "deep_learning"),
  mcp: skillIcon("MCP", "mcp"),
  mongodb: skillIcon("MongoDB", "mongodb"),
};
export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};
const projects: Project[] = [
  {
    id: "vyaparvoice",
    category: "Voice AI  / Product",
    title: "VyaparVoice",
    src: "/assets/projects-screenshots/vyaparvoice/landing.png",
    screenshots: ["landing.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.deep_learning,
        PROJECT_SKILLS.js,
        PROJECT_SKILLS.gemini,
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.rnn,
      ],
      backend: [
        PROJECT_SKILLS.nodejs,
        PROJECT_SKILLS.firebase,
        PROJECT_SKILLS.git,
        PROJECT_SKILLS.mongodb,
      ],
    },
    live: "https://vyaparvoice-web-ym.onrender.com/",
    github: "https://github.com/Yash22022006-glitch/VyaparVoice_Web",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A multilingual voice-first platform designed for small business owners, helping simplify conversations, order management, and business communication.
          </TypographyP>
          <TypographyP className="font-mono ">
            Building a voice-first business communication platform designed to help small shopkeepers manage conversations, understand orders, and communicate across languages. Multilingual speech processing for order management and conversation handling. Integrating Gemini API for natural language understanding and response generation. Designed for low-resource environments with offline-first capabilities.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Voice-First Order Management</TypographyH3>
          <p className="font-mono mb-2">
            Shopkeepers can speak orders in their native language — the system transcribes, understands, and structures them into actionable order data with item extraction and quantity parsing.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/vyaparvoice/voice-order.png`,
              `${BASE_PATH}/vyaparvoice/multilingual.png`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">Cross-Language Communication</TypographyH3>
          <p className="font-mono mb-2">
            Real-time translation between shopkeeper and customer languages using Gemini's multimodal capabilities. Preserves context and business terminology across languages.
          </p>
          <SlideShow images={[`${BASE_PATH}/vyaparvoice/translation.png`]} />

          <TypographyH3 className="my-4 mt-8">Technologies</TypographyH3>
          <p className="font-mono mb-2">
            React, JavaScript, Gemini API, Node.js, Firebase, Git
          </p>
        </div>
      );
    },
  },
  {
    id: "mtraffic",
    category: "AI / Hackathon",
    title: "M-TRAFFIC COP",
    src: "/assets/projects-screenshots/mtraffic/landing.png",
    screenshots: ["landing.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.tensorflow,
        PROJECT_SKILLS.js,
        PROJECT_SKILLS.yolo,
      ],
      backend: [
        PROJECT_SKILLS.nodejs,
        PROJECT_SKILLS.sql,
      ],
    },
    live: "https://ai.studio/apps/7bf31999-9343-4d1c-8dfd-a9fccedf5980",
    github: "https://github.com/Yash22022006-glitch/M-Traffic-Cop-2.0",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A hackathon project focused on applying AI to traffic monitoring and violation detection.
          </TypographyP>
          <TypographyP className="font-mono ">
            AI-Based Traffic Monitoring system built for the Tamil Nadu Police Hackathon. Uses computer vision and deep learning to detect traffic violations including helmet-less riders, triple riding, signal jumping, and wrong-way driving in real-time from CCTV feeds.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Recognition</TypographyH3>
          <p className="font-mono mb-2">
            <strong>3rd Prize — Tamil Nadu Police Hackathon, January 2026</strong>
          </p>

          <TypographyH3 className="my-4 mt-8">Violation Detection</TypographyH3>
          <p className="font-mono mb-2">
            Real-time detection of multiple traffic violations using YOLOv8: helmet compliance, passenger count, lane discipline, signal adherence. Processes multiple CCTV streams simultaneously.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/mtraffic/helmet-detection.png`,
              `${BASE_PATH}/mtraffic/violation-dashboard.png`,
              `${BASE_PATH}/mtraffic/record-page.png`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">Technologies</TypographyH3>
          <p className="font-mono mb-2">
            Python, TensorFlow, OpenCV, YOLO, NumPy, Pandas, Node Js, Google API
          </p>
        </div>
      );
    },
  },
  {
    id: "welfyconnect",
    category: "Safety / Hackathon",
    title: "WELFY CONNECT",
    src: "/assets/projects-screenshots/welfyconnect/landing.png",
    screenshots: ["landing.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.html,
        PROJECT_SKILLS.css,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.js,
        PROJECT_SKILLS.firebase,
      ],
      backend: [
        PROJECT_SKILLS.nodejs,
        PROJECT_SKILLS.sql,
        PROJECT_SKILLS.git,
      ],
    },
    live: "https://welfyconnect1422.netlify.app/",
    github: "https://github.com/Yash22022006-glitch/WELFY-CONNECT-FINAL",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A technology concept focused on improving safety and emergency response through connected digital services.
          </TypographyP>
          <TypographyP className="font-mono ">
            Safety and Emergency Response Platform built for the Bharath University Hackathon. Connects users with emergency services, provides real-time location sharing, SOS alerts, and community safety features. Designed for rapid deployment and offline resilience.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Recognition</TypographyH3>
          <p className="font-mono mb-2">
            <strong>2nd Prize — Bharath University Hackathon, October 2025</strong>
          </p>

          <TypographyH3 className="my-4 mt-8">Emergency Response Features</TypographyH3>
          <p className="font-mono mb-2">
            One-tap SOS with live location sharing, emergency contact notification, nearest hospital/police station finder, and community safety alerts. Works with intermittent connectivity.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/welfyconnect/sos.png`,
              `${BASE_PATH}/welfyconnect/dashboard.png`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">Technologies</TypographyH3>
          <p className="font-mono mb-2">
            React, JavaScript, Firebase, Node.js, Git, Sql, WhatsApp API
          </p>
        </div>
      );
    },
  },
  {
    id: "axion ai",
    category: "Autonomous AI / Intelligence Platform",
    title: "Axion AI",
    src: "/assets/projects-screenshots/axion-ai/landing.png",
  screenshots: ["landing.png"],
  skills: {
    frontend: [
      PROJECT_SKILLS.python,
      PROJECT_SKILLS.deep_learning,
      PROJECT_SKILLS.rnn,
      PROJECT_SKILLS.gemini,
      PROJECT_SKILLS.js,
    ],
    backend: [
      PROJECT_SKILLS.nodejs,
      PROJECT_SKILLS.git,
      PROJECT_SKILLS.mcp,
      PROJECT_SKILLS.python
    ],
  },
    live: "https://github.com/Yash22022006-glitch/Axion-AI",
    github: "https://github.com/Yash22022006-glitch/Axion-AI",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            AXION AI is a unified AI operating environment designed to bring
          intelligent conversations, research, knowledge management,
          autonomous agents, automation, and development tools into one
          integrated platform.
          </TypographyP>
          <TypographyP className="font-mono ">
            Developed as a desktop and web-based AI platform with a
          Bring Your Own Key (BYOK) community edition. The system combines
          a Next.js frontend with a FastAPI backend, SQLite database,
          and Electron desktop integration. Its capabilities include
          AI chat, document intelligence, knowledge retrieval,
          research workflows, agent automation, data intelligence,
          machine learning, and coding assistance.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">AXION Knowledge Engine</TypographyH3>
          <p className="font-mono mb-2">
            Built a document intelligence pipeline that allows users to
          upload PDF, DOCX, TXT, CSV, XLSX, PPTX, and image files.
          The pipeline processes documents through parsing, chunking,
          embeddings, vector storage, retrieval, and LLM-based
          question answering.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/axion-ai/knowledge-engine.png`,
              `${BASE_PATH}/axion-ai/settings.png`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">Intelligent AI Assistant</TypographyH3>
          <p className="font-mono mb-2">
            Designed an enhanced conversational experience that
          understands user intent, asks relevant follow-up questions,
          and transforms simple prompts into clearer instructions.
          This helps users interact with AI more effectively.
          </p>
          <SlideShow images={[`${BASE_PATH}/axion-ai/ai-assistant.png`]} />

          <TypographyH3 className="my-4 mt-8">Technologies</TypographyH3>
          <p className="font-mono mb-2">
            Python, FastAPI, Next.js, JavaScript, SQLAlchemy, Alembic, SQLite, Electron, PyInstaller, Git
          </p>
        </div>
      );
    },
  },
  {
    id: "ecotwin",
    category: "Voice AI  / Product",
    title: "EcoTwin",
    src: "/assets/projects-screenshots/ecotwin/landing.png",
    screenshots: ["landing.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.js,
        PROJECT_SKILLS.gemini,
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.deep_learning,
        PROJECT_SKILLS.yolo,
      ],
      backend: [
        PROJECT_SKILLS.nodejs,
        PROJECT_SKILLS.firebase,
        PROJECT_SKILLS.git,
      ],
    },
    live: "https://github.com/Yash22022006-glitch/EcoTwin",
    github: "https://github.com/Yash22022006-glitch/EcoTwin",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A satellite-based environmental monitoring system designed
            to identify air and water pollution, encourage public reporting,
            and improve environmental awareness.
          </TypographyP>
          <TypographyP className="font-mono ">
            ECOTWIN is an environmental monitoring concept focused on
            detecting pollution through satellite-based monitoring.
            The platform is designed to support the identification of
            air and water pollution, enable citizens to report environmental
            concerns, and provide automated alerts to municipal authorities
            for better environmental monitoring and response.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Satellite-Based Pollution Detection</TypographyH3>
          <p className="font-mono mb-2">
            Designed a monitoring approach that uses satellite-based
            information to identify potential air and water pollution.
            The objective is to improve environmental observation and
            help identify affected areas.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/ecotwin/pollution-detection.png`,
              `${BASE_PATH}/ecotwin/analysis.png`,
              `${BASE_PATH}/ecotwin/report.png`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">Public Environmental Reporting</TypographyH3>
          <p className="font-mono mb-2">
            Designed a public reporting feature that allows people to
            report environmental pollution concerns and contribute
            information for environmental monitoring.
          </p>
          <SlideShow images={[`${BASE_PATH}/ecotwin/task.png`]} />

          <TypographyH3 className="my-4 mt-8">Technologies</TypographyH3>
          <p className="font-mono mb-2">
            React, JavaScript, Gemini API, Node.js, Firebase, Git
          </p>
        </div>
      );
    },
  },
  {
    id: "smart-dustbin",
    category: "IoT / Smart Waste Management",
    title: "AI Waste Segregation & Monitoring System",
    src: "/assets/projects-screenshots/smart-dustbin/landing.png",
    screenshots: ["landing.png"],
  skills: {
    frontend: [
      PROJECT_SKILLS.python,
      PROJECT_SKILLS.deep_learning,
      PROJECT_SKILLS.react,
      PROJECT_SKILLS.gemini,
      PROJECT_SKILLS.pytorch,
      PROJECT_SKILLS.js,
    ],
    backend: [
      PROJECT_SKILLS.nodejs,
      PROJECT_SKILLS.sql,
      PROJECT_SKILLS.mcp,
      PROJECT_SKILLS.python
    ],
  },
    live: "https://github.com/Yash22022006-glitch/Waste-Management-System-App",
    github: "https://github.com/Yash22022006-glitch/Waste-Management-Monitoring-System",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            An IoT-powered smart waste management system designed to
          monitor garbage levels in real time, detect overflowing
          dustbins, and improve waste collection efficiency.
          </TypographyP>
          <TypographyP className="font-mono ">
            Developed a smart garbage monitoring concept that connects
          dustbins to a cloud database for real-time status and location
          tracking. The system uses IoT and image processing to identify
          overflowing bins, communicate collection requirements, and
          support automated waste management. Voice alerts help notify
          relevant authorities or garbage collectors when attention
          is required.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Real-Time Dustbin Monitoring</TypographyH3>
          <p className="font-mono mb-2">
            Designed an IoT-based monitoring system that tracks dustbin
          status and location and transmits the information to a
          cloud database. This helps garbage collectors identify
          bins that require collection.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/smart-dustbin/dustbin-monitoring.png`,
              `${BASE_PATH}/smart-dustbin/dashboard.png`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">Image-Based Overflow Detection</TypographyH3>
          <p className="font-mono mb-2">
            Integrated image processing to identify garbage overflow
          conditions. The system is designed to detect when a dustbin
          requires attention and communicate the status to the
          waste management authorities.
          </p>
          <SlideShow images={[`${BASE_PATH}/smart-dustbin/overflow-detection.png`]} />

          <TypographyH3 className="my-4 mt-8">Technologies</TypographyH3>
          <p className="font-mono mb-2">
            Python, FastAPI, Next.js, JavaScript, SQLAlchemy, IoT, Image Processing, Cloud Database, Real-Time Monitoring, Voice Alerts
          </p>
        </div>
      );
    },
  },
];
export default projects;
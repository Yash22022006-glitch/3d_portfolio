const config = {
  title: "Yashvanth S R | AI Engineer & AI Software Developer",
  description: {
    long: "Yashvanth S R, an aspiring AI Engineer and Software Developer. Building intelligent systems and practical software solutions through AI, machine learning, and creative engineering.",
    short:
      "Discover the portfolio of Yashvanth S R, an AI Engineer building intelligent systems through AI, ML, and creative engineering.",
  },
  keywords: [
    "Yashvanth S R",
    "portfolio",
    "AI Engineer",
    "AI Software Developer",
    "Machine Learning",
    "Deep Learning",
    "Computer Vision",
    "Generative AI",
    "Full Stack Developer",
    "Python",
    "React",
    "TensorFlow",
    "PyTorch",
  ],
  author: "Yashvanth S R",
  tagline: "AI Engineer & AI Software Developer",
  email: "yashmurugan2006@gmail.com",
  site: process.env.NEXT_PUBLIC_SITE_URL || "https://3d-portfolio.vercel.app",

  githubUsername: "Yash22022006-glitch",
  githubRepo: "3d_portfolio",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  portfoliosHere: "https://portfolios.here/yashvanth-s-r",
  social: {
    twitter: "https://x.com/Yashmurugan",
    linkedin: "https://www.linkedin.com/in/yashvanth-s-r-985835295/",
    instagram: "https://www.instagram.com/murugan_222/",
    facebook: "https://www.facebook.com/YashMurugan222/",
    github: "https://github.com/Yash22022006-glitch",
  },
};
export { config };
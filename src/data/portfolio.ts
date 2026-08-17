// Central place for editable content. Replace placeholder links below.

export const LINKS = {
  github: "https://github.com/SoundaryaPotdra",
  linkedin: "https://www.linkedin.com/in/soundarya-potdar-92603b271/", // TODO: replace with your LinkedIn profile URL
  email: "mailto:soundaryapotdar05@gmail.com",
  researchPaper: "[RESEARCH_PAPER_LINK]",
};

export const NAV_ITEMS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Research", id: "research" },
  { label: "Contact", id: "contact" },
];

export const TECH_STACK = [
  {
    title: "Languages",
    icon: "code",
    items: ["Python", "Java", "C / C++", "Dart", "SQL (MySQL)"],
  },
  {
    title: "AI / ML",
    icon: "brain",
    items: ["Generative AI","LangChain","LangGraph","TensorFlow", "PyTorch", "OpenCV", "YOLOv8"],
  },
  {
    title: "Data Engineering & Cloud",
    icon: "monitor",
    items: ["Snowflake", "Snowpark", "PySpark", "Databricks", "Azure Data Lake (ADLS)", "Azure Data Factory"],
  },
  {
    title: "Tools & Others",
    icon: "wrench",
    items: ["Flutter", "FastAPI", "Flask", "Git & GitHub","VS Code"],
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  github: string;
  external?: string;
  paper?: string;
};

export const PROJECTS: Project[] = [
  {
    title: "Multimodal Sentiment Analysis using Cross-Attention",
    description:
      "Tri-modal sentiment analysis for code-mixed social media posts using Text, Image, and Emoji fusion. The system uses MuRIL for multilingual text, CLIP ViT-B/32 for visual features, and Emoji2Vec for emoji embeddings, combined through cross-attention fusion to classify sentiment as Positive, Neutral, or Negative.",
    tags: ["Gradio", "PyTorch", "NLP", "Computer Vision", "Multimodal AI"],
    github: "https://github.com/SoundaryaPotdra/Multimodal-Sentiment-Analysis", // TODO: replace with the project repository URL
    paper: "https://github.com/SoundaryaPotdra/Multimodal-Sentiment-Analysis",
  },
  {
    title: "Smart Classroom Energy Monitoring System",
    description:
      "Developed a smart classroom energy monitoring system using YOLOv8 and OpenCV to detect human presence in real time and optimize energy usage. Integrated the Telegram Bot API for real-time alerts, enabling efficient monitoring and reducing unnecessary power consumption.",
    tags: ["Python", "OpenCV", "YOLOv8", "CNN", "Telegram Bot API"],
    github: "https://github.com/SoundaryaPotdra/Smart-Classroom-Energy-Monitoring", // TODO: replace with the project repository URL
    external: "https://github.com/SoundaryaPotdra/Smart-Classroom-Energy-Monitoring", // TODO: replace with the live/demo URL
  },
  {
    title: "AI Powered Supply Chain Management System",
    description:
      "Agentic AI-powered Supply Chain Management system for e-commerce, using single & multi-agent workflows to forecast demand, monitor inventory, automate procurement, optimize logistics, and handle customer communication with Human-in-the-Loop approval.",
    tags: ["Azure OpenAI", "LangChain", "LangGraph", "CrewAI", "Streamlit"],
    github: "https://github.com/SoundaryaPotdra/AI-Powered-Supply-Chain-Management-System", // TODO: replace with the project repository URL
    external: "https://github.com/SoundaryaPotdra/AI-Powered-Supply-Chain-Management-System", // TODO: replace with the live/demo URL
  },
  {
    title: "AI Desktop Assistant",
    description:
      "A voice-based AI assistant that understands natural-language commands and can interact with your laptop, including opening applications and files, sending WhatsApp messages, and remembering frequently used paths, applications, and contacts.",
    tags: ["OpenAI API", "Streamlit", "pyttsx3", "JSON", "PyWhatKit"],
    github: "https://github.com/SoundaryaPotdra/AI-Assistant", // TODO: replace with the project repository URL
    external: "https://github.com/SoundaryaPotdra/AI-Assistant", // TODO: replace with the live/demo URL
  },
  {
    title: "Student Dropout Analysis Website",
    description:
      "Built an analytical dashboard to visualize student dropout trends and academic performance insights.",
    tags: ["HTML", "CSS", "Java", "Python", "SQL"],
    github: "https://github.com/SoundaryaPotdra/Placement-Management", // TODO: replace with the project repository URL
    external: "https://github.com/SoundaryaPotdra/Placement-Management", // TODO: replace with the live/demo URL
  },
  {
    title: "Virtual Mouse",
    description: "Developed a gesture-controlled virtual mouse using computer vision.",
    tags: ["Python", "OpenCV"],
    github: "https://github.com/SoundaryaPotdra/Virtual-Mouse", // TODO: replace with the project repository URL
    external: "https://github.com/SoundaryaPotdra/Virtual-Mouse", // TODO: replace with the live/demo URL
  },
];

export const EXPERIENCE = {
  company: "NEVENUE India",
  role: "Web Development Intern",
  period: "Jun 2024 – Jul 2024",
  bullets: [
    "Assisted in website design and development tasks.",
    "Supported research activities for digital solutions.",
    "Learned social media marketing and branding.",
  ],
};

export const RESEARCH = {
  title:
    "Tri-Modal Sentiment Analysis of Code-Mixed Social Media Posts using Text, Image, and Emoji Fusion",
  description:
    "A research project focused on multimodal sentiment analysis of code-mixed social media posts by jointly analyzing textual, visual, and emoji information. The approach combines MuRIL for code-mixed text representation, CLIP ViT-B/32 for visual feature extraction, Emoji2Vec for emoji embeddings, and a Cross-Attention based fusion mechanism.",
  tags: [
    "Multimodal AI",
    "NLP",
    "Computer Vision",
    "MuRIL",
    "CLIP",
    "Emoji2Vec",
    "Cross-Attention",
  ],
  url: LINKS.researchPaper,
};

export const CONTACT = {
  email: "soundaryapotdar05@gmail.com",
  phone: "7385721668",
  location: "Kolhapur, Maharashtra, India",
};

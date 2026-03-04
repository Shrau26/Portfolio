
export const SKILLS = [
  { ico: "⌨️", name: "Programming",        pills: ["Java", "Python", "JavaScript", "C++", "SQL"] },
  { ico: "🌐", name: "Web Development",     pills: ["HTML5", "CSS3", "React", "Flask", "REST APIs"] },
  { ico: "🗄️", name: "Databases",           pills: ["MySQL", "Supabase", "PostgreSQL", "CRUD"] },
  { ico: "🤖", name: "AI / Machine Learning",pills: ["Machine Learning", "CNN", "Image Processing", "Model Training"] },
  { ico: "🔐", name: "Security",             pills: ["SHA-256 Hashing", "Logistic Map Encryption", "Steganography", "MFA"] },
  { ico: "🛠️", name: "Tools & Platforms",   pills: ["Git", "GitHub", "VS Code", "Postman", "NPM"] },
];

export const PROJECTS = [
  { id:"01", cat:["ai"],
    title:"PlantAI – Leaf Disease Prediction",
    desc:"Deep learning system using CNN to classify healthy vs. diseased plant leaves with advanced preprocessing pipelines.",
    feats:["CNN-based leaf disease classification","Image preprocessing & augmentation","Model training & accuracy optimisation","Real-world agricultural AI application"],
    tech:["Python","CNN","TensorFlow","Image Processing"],
    impact:"💡 Helps farmers detect plant diseases early, reducing crop loss.", gh:"#" },
  { id:"02", cat:["web","ai"],
    title:"MediGuide – AI Health Assistant",
    desc:"AI-based health triage assistant that suggests medical conditions and provides guidance based on user-reported symptoms.",
    feats:["Symptom-based AI via Gemini API","Secure login & auth system","Medicine suggestions + safety warnings","Automated reminder scheduling"],
    tech:["Flask","Supabase","Gemini API","JavaScript"],
    impact:"💡 Provides accessible preliminary health guidance.", gh:"#", demo:"#" },
  { id:"03", cat:["security"],
    title:"Secure MFA with Image Encryption",
    desc:"Multi-layer authentication combining SHA-256, graphical passwords, steganography and logistic map image encryption.",
    feats:["SHA-256 password hashing","Cued click-based graphical password","Steganographic image storage","Multi-layer decryption on login"],
    tech:["Python","MySQL","SHA-256","Steganography"],
    impact:"💡 Enhances authentication far beyond single-factor systems.", gh:"#" },
  { id:"04", cat:["ai"],
    title:"Multilingual Digit Recognizer",
    desc:"CNN model recognising handwritten digits in both English and Devanagari scripts with high accuracy.",
    feats:["Advanced image preprocessing","CNN with Keras/TensorFlow","Dual-language dataset support","High-accuracy multilingual prediction"],
    tech:["Python","CNN","Keras","TensorFlow"],
    impact:"💡 Enables multilingual recognition for education & banking.", gh:"#" },
  { id:"05", cat:["web"],
    title:"BlackZip – PDF & Image Compressor",
    desc:"Lightweight utility for compressing images and merging PDF files efficiently with a clean user-friendly interface.",
    feats:["Smart lossless image compression","Multi-file PDF merging","User-friendly interface","Optimised file size reduction"],
    tech:["Python","File Handling","Compression Algorithms"],
    impact:"💡 Improves storage efficiency and document workflows.", gh:"#" },
];

export const ACHIEVEMENTS = [
  { icon:"🏆",
    title:"Finalist — DIPEX 2025 (State Level)",
    org:"Directorate of Technical Education, Maharashtra",
    sub:"Represented VIT Pune among top engineering project teams across the entire state",
    badge:"State Level · 2025" },
  { icon:"🎓",
    title:"Participant — DIPEX 2026 (Idea Presentation)",
    org:"Directorate of Technical Education, Maharashtra",
    sub:"Selected for Idea Presentation Round, Pune Region — recognition of innovative project concepts",
    badge:"Pune Region · 2026" },
];

export const CERTS = [
  { ico:"🎨", name:"Google UX Design Certificate",    issuer:"Google",  year:"Jan 2026" },
  { ico:"🐍", name:"Python & SQL for Data Science",   issuer:"Scaler",  year:"Jan 2026" },
  { ico:"🤖", name:"AI & ML Virtual Internship",       issuer:"Kodacy",  year:"Jan 2026" },
  { ico:"🏅", name:"Certificate – OpScape 2.0",        issuer:"Unstop",  year:"Feb 2026" },
];

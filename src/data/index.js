import { 
  SiPython, SiCplusplus, SiJavascript, SiGnubash,  SiTensorflow,
  SiPytorch,
  SiReact, SiTailwindcss, SiHtml5, SiNodedotjs,
  SiLinux, SiGit, SiBurpsuite, SiWireshark,SiGooglecolab,
} from 'react-icons/si';
import { FaShieldAlt, FaRobot, FaLock, FaNetworkWired, FaLaptopCode, FaCode, FaJava } from 'react-icons/fa';
import { SiOwasp } from 'react-icons/si';


export const personalInfo = {
  name: "Ankit Raj",
  role: "A Full-Stack Developer with a strong interest in Artificial Intelligence",
  summary: "Focused on building secure, scalable applications with clean code and effective problem-solving",
  email: "ankitraj58370@gmail.com",
  socials: {
    github: "https://github.com/ankitraj0906",
    linkedin: "https://www.linkedin.com/in/ankitrajjbd/",
    leetcode: "https://leetcode.com/u/ankitraj0906/",
    instagram: "https://instagram.com/ig_ankitraj/"
  },
  metrics: [
    { label: "YEARS CODING", value: "2+" },
    { label: "AUTOMATION COVERAGE", value: "95%" },
    { label: "PARALLEL TEST RUNS", value: "20+" },
    { label: "CGPA — AIMT", value: "7" }
  ]
};

export const aboutMe = {
  intro: "I’m Ankit Raj, a Computer Science and Engineering student at Ambalika Institute of Managment & Technology, Lucknow, with a strong interest in building scalable full-stack applications and automation-driven solutions.",
  background: "My experience includes working with the MERN stack (MongoDB, Express.js, React, Node.js) to develop dynamic and responsive web applications. I enjoy building end-to-end solutions, from designing intuitive user interfaces in React to developing robust backend services and APIs.",
  passion: "Beyond academics, I have focused on Artificial Intelligence and Machine Learning through practical projects and continuous learning. I have earned certifications in Generative AI and enjoy exploring new AI technologies and tools. I am a collaborative team player with strong analytical skills and a commitment to learning, growth, and innovation."
};

export const skills = [
  {
    category: "Programming",
    items: [
      { name: "Python", Icon: SiPython, color: "#3776AB" },
      { name: "Java", Icon: FaJava, color: "#007396" },
      { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
      { name: "Bash", Icon: SiGnubash, color: "#4EAA25" },
    ]
  },
  {
    category: "Web Tech",
    items: [
      { name: "React", Icon: SiReact, color: "#61DAFB" },
      { name: "Tailwind", Icon: SiTailwindcss, color: "#06B6D4" },
      { name: "HTML", Icon: SiHtml5, color: "#E34F26" },
      { name: "Node.js", Icon: SiNodedotjs, color: "#339933" },
    ]
  },
  {
  category: "AI & ML",
  items: [
    { name: "Python", Icon: SiPython, color: "#3776AB" },
    { name: "TensorFlow", Icon: SiTensorflow, color: "#FF6F00" },
    { name: "PyTorch", Icon: SiPytorch, color: "#EE4C2C" },
    { name: "Generative AI", Icon: FaRobot, color: "#10A37F" },
  ]
},
  {
    category: "Tools",
    items: [
    { name: "Git", Icon: SiGit, color: "#F05032" },
    { name: "Jupyter Notebook", Icon: FaLaptopCode, color: "#F37626" },
    { name: "Google Colab", Icon: SiGooglecolab, color: "#F9AB00" },
    { name: "VS Code", Icon: FaCode, color: "#007ACC" },
    ]
  }
];

export const projects = [
  {
    id: 1,
    title: "TalentTrace",
    description: "A full-stack MERN web application for managing student portfolios and streamlining recruitment with AI-powered ATS scoring and bulk import capabilities.",
    image: "/assets/projects/talentTrace.png",
    techStack: ["React", "MongoDB", "Express.js", "Node.js","CSV/PDF Parsing", "REST API","Tailwind CSS"],
    liveDemo: "https://talenttrace-livid.vercel.app/",
    github: "https://github.com/ankitraj0906/"
  },
  {
    id: 2,
    title: "DhanMatrix",
    description: "A full-stack stock trading platform that enables real-time market tracking, secure buy/sell transactions, and efficient portfolio management through an intuitive user interface.",
    image: "/assets/projects/dhanMatrix.png",
    techStack: ["React", "MongoDB", "Express.js", "Node.js", "Tailwind CSS", "Vite"],
    liveDemo: "https://dhanmatrix.netlify.app/",
    github: "https://github.com/ankitraj0906/"
  },
  {
    id: 3,
    title: "Wandarlust",
    description: "A scalable accommodation booking platform enabling users to discover, list, and manage properties through a secure and user-friendly interface.",
    image: "/assets/projects/wandarlust.png",
    techStack: ["React", "MongoDB", "Express.js", "Node.js","REST API","Tailwind CSS"],
    liveDemo: "https://wanderlust-16wc.onrender.com/",
    github: "https://github.com/ankitraj0906/"
  }
];

export const certifications = [
  {
    id: 1,
    title: "Android App Development",
    issuer: "Acmegrade Pvt Ltd",
    date: "Sep 2025",
    image: "/assets/certificates/acmegrade.jpg"
  },
  {
    id: 2,
    title: "Ai & Cloud Technologies",
    issuer: "Edunet Foundation",
    date: "Aug 2025",
    image: "/assets/certificates/eduai.jpg"
  },
  {
    id: 3,
    title: "Frontend Web Development",
    issuer: "Edunet Foundation",
    date: "Sep 2025",
    image: "/assets/certificates/edufrontend.jpg"
  },
  {
    id: 4,
    title: "Artificial Intelligence Fundamentals",
    issuer: "IBM Skillbuild",
    date: "Oct 2025",
    image: "/assets/certificates/AiIBm2.png"
  },
  {
    id: 5,
    title: "Journey To Cloud",
    issuer: "IBM",
    date: "July 2025",
    image: "/assets/certificates/cloudibm.png"
  },
  {
    id: 6,
    title: "Web Development",
    issuer: "IBM",
    date: "Sep 2025",
    image: "/assets/certificates/ibmwebdev.png"
  },
  {
    id: 7,
    title: "Artificial Intelligence",
    issuer: "Edunet-IBM",
    date: "Oct 2025",
    image: "/assets/certificates/EduAi.png"
  },
  {
    id: 8,
    title: "GenAi Powered Data Analytics Job Simulation",
    issuer: "Tata forage",
    date: "Sep 2025",
    image: "/assets/certificates/genaiforage.png"
  },
  {
    id: 9,
    title: "CyberSecurity Analyst Job Simulation",
    issuer: "Tata forage",
    date: "Oct 2025",
    image: "/assets/certificates/foragecyber.png"
  },
  {
    id: 10,
    title: "Frontend Web Development",
    issuer: "Edunet-IBM",
    date: "Sep 2025",
    image: "/assets/certificates/ibmfrontend.png"
  },
  {
    id: 11,
    title: "Getting Started with Artificial Intelligence",
    issuer: "IBM",
    date: "Oct 2025",
    image: "/assets/certificates/Ai_ibm.png"
  },
];

export const achievements = [
  {
    title: "Summer Training Internship",
    description: "Completed intensive training in Data Structures and Algorithms, mastering complex problem-solving techniques.",
    icon: "HiOutlineAcademicCap",
    date: "Summer 2025"
  },
  {
    title: "LeetCode Milestone",
    description: "Successfully solved 100+ challenges on LeetCode, demonstrating strong algorithmic thinking and coding proficiency.",
    icon: "SiLeetcode",
    date: "Ongoing"
  },
  {
    title: "Hackathon",
    description: "Participated in an intensive 24-hour Capture The Flag competition, solving complex security challenges and vulnerability exploits.",
    icon: "FaShieldAlt",
    date: "2024"
  }
];

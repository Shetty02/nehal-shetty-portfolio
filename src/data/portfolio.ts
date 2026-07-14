export interface PersonalInfo {
  name: string;
  title: string;
  sub_title: string;
  bio: string;
  phone: string;
  email: string;
  linkedin: string;
  linkedin_username: string;
  github: string;
  github_username: string;
}

export interface EducationInfo {
  school: string;
  degree: string;
  location: string;
  duration: string;
}

export interface ExperienceInfo {
  role: string;
  company: string;
  location: string;
  duration: string;
  description: string[];
}

export interface ProjectInfo {
  title: string;
  tagline: string;
  technologies: string[];
  github: string;
  live: string;
  description: string[];
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface PortfolioData {
  personal: PersonalInfo;
  skills: SkillCategory[];
  education: EducationInfo[];
  experience: ExperienceInfo[];
  projects: ProjectInfo[];
}

export const portfolioData: PortfolioData = {
  personal: {
    name: "Nehal Shetty",
    title: "React.js Developer",
    sub_title: "Full Stack Web Developer specializing in React.js, Next.js, and Node.js",
    bio: "A results-driven Full Stack Web Developer who transitioned from a background in Mechanical Engineering to software development via an intensive bootcamp. Specializing in high-performance web applications using React.js and Next.js, with hands-on experience building complex MERN applications, real-time modules, and client-facing features for production client projects (including BCR platform integrations).",
    phone: "6351266005",
    email: "nehalshetty7@gmail.com",
    linkedin: "https://linkedin.com/in/nehal-shetty-255148143",
    linkedin_username: "nehal-shetty-255148143",
    github: "https://github.com/Shetty02",
    github_username: "Shetty02",
  },
  skills: [
    {
      category: "Languages",
      items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "SQL"]
    },
    {
      category: "Frameworks",
      items: ["React.js", "Next.js", "Node.js", "Express.js", "React Hooks", "React Router DOM"]
    },
    {
      category: "Data Fetching & Forms",
      items: ["TanStack Query (React Query)", "React Hook Form", "Zod"]
    },
    {
      category: "Styling",
      items: ["TailwindCSS", "Bootstrap", "Vite"]
    },
    {
      category: "Database & Backend Services",
      items: ["Supabase (Auth, Database)", "MongoDB", "Mongoose ODM"]
    },
    {
      category: "Developer Tools",
      items: ["Git", "GitHub", "Postman", "VS Code", "Vercel", "Netlify", "Firebase"]
    },
    {
      category: "Practices",
      items: ["Agile/Scrum", "Responsive Design", "Component-Based Architecture", "Code Reviews", "Performance Optimization"]
    }
  ],
  education: [
    {
      school: "Shroff S.R Rotary Institute of Chemical Technology",
      degree: "Bachelor of Engineering in Mechanical Engineering",
      location: "Ankleshwar, Gujarat",
      duration: "2014 - 2018"
    },
    {
      school: "Acciojob",
      degree: "Full Stack Web Development Bootcamp (React, Node.js, MongoDB, SQL, DSA)",
      location: "Remote",
      duration: "March 2022 - Feb. 2023"
    }
  ],
  experience: [
    {
      role: "React.js Developer",
      company: "Digipie Technologies LLP",
      location: "Surat, Gujarat",
      duration: "May 2023 - Present",
      description: [
        "Developed and maintained scalable, responsive, and high-performance web applications using React.js, Next.js, TypeScript, and JavaScript across multiple production client projects.",
        "Developed responsive and reusable React components from Figma designs, collaborated with backend developers to integrate REST APIs, and delivered production-ready features across multiple client applications.",
        "Developed secure and data-driven frontend applications using Supabase, TanStack Query, React Hook Form, and Zod.",
        "Developed authentication flows, educator dashboard modules, subscription billing workflows, and integrated Stripe payment processing for subscription-based applications.",
        "Integrated AI-powered content generation workflows, template management features, and server-side APIs to enhance application functionality and user experience.",
        "Migrated a large-scale production application from JavaScript to TypeScript, improving maintainability, type safety, and developer productivity.",
        "Implemented frontend performance optimizations, reusable component architecture, responsive designs, and SEO improvements including dynamic sitemap generation.",
        "Resolved 200+ production issues across multiple applications while maintaining application stability and delivering high-quality releases.",
        "Participated in Agile development, sprint planning, code reviews, feature estimation, Git-based workflows, and mentored interns on production development practices."
      ]
    },
    {
      role: "MERN Stack Developer Intern",
      company: "Com.Bot - WhatsApp API, Bot Builder & Automation",
      location: "Surat, Gujarat",
      duration: "March 2023 - April 2023",
      description: [
        "Developed responsive Login & Signup interfaces using React.js; developed WhatsApp automation (scheduling, bot triggers) using Node.js & Express.js.",
        "Designed MongoDB schemas with Mongoose ODM for user sessions, bot configs, and message logs.",
        "Full-cycle MERN development: REST API design -> MongoDB -> React frontend integration."
      ]
    }
  ],
  projects: [
    {
      title: "RealChat",
      tagline: "Real-Time Chat Application",
      technologies: ["Next.js", "Node.js", "MongoDB", "Socket.IO", "WebRTC"],
      github: "https://github.com/Shetty02/RealChat",
      live: "https://realchat-app-rouge.vercel.app/",
      description: [
        "Built a full-stack real-time chat application with JWT authentication, public chat rooms, private messaging, guest login, and real-time communication using Next.js, Node.js, MongoDB, and Socket.IO.",
        "Implemented instant messaging, typing indicators, online user presence, browser notifications, emoji support, file sharing, friend requests, and user blocking.",
        "Developed one-to-one audio and video calling using WebRTC with Socket.IO signaling, ICE candidate exchange, and peer-to-peer communication.",
        "Designed reusable React Context providers, integrated REST APIs, managed real-time application state, and deployed the frontend on Vercel with a separate Render backend."
      ]
    },
    {
      title: "Code-Deck WA (Online IDE)",
      tagline: "Browser-based Code Execution Playground",
      technologies: ["React.js", "JavaScript", "Monaco Editor"],
      github: "https://github.com/Shetty02/Code-Deck",
      live: "https://code-deck.vercel.app",
      description: [
        "Built a browser-based multi-language online IDE using Monaco Editor with real-time code execution and input handling.",
        "Implemented modular architecture using React Context API, dark/light themes, and shareable snippet URLs.",
        "Designed a smooth in-browser coding experience without requiring user login; deployed the application on Vercel with CI/CD."
      ]
    },
    {
      title: "Netflix-GPT",
      tagline: "AI-Powered Movie Recommendations",
      technologies: ["React.js", "Redux Toolkit", "TailwindCSS", "OpenAI API", "Firebase"],
      github: "https://github.com/Shetty02/Netflix-GPT",
      live: "",
      description: [
        "Developed an AI-powered movie recommendation platform using OpenAI GPT API and dynamic prompts.",
        "Integrated TMDB API for real-time movie data and implemented Firebase authentication (Google OAuth) with Firestore watchlist persistence.",
        "Managed global state efficiently using Redux Toolkit; added skeleton loaders, infinite scroll, code splitting, and lazy loading."
      ]
    }
  ]
};

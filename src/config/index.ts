import type { SiteConfig, SiteContent } from "../types";

export const SITE_CONFIG: SiteConfig = {
  title: "Shifa Amankwa-Gabbey - Official Portfolio",
  author: "Shifa Amankwa-Gabbey",
  description:
    "I'm a Computer Engineering student with a passion for visual design, where I combine creativity, customisation, and technology to bring clarity and impact to digital projects.",
  lang: "en-GB",
  siteLogo: "/alejandro-small.jpg",
  navLinks: [
    { text: "profile", href: "/#profile" },
    { text: "experience", href: "/#experience" },
    { text: "projects", href: "/#projects" },
    { text: "skills", href: "/#skills" },
    { text: "beyond engineering", href: "/#beyond-engineering" },
    { text: "let's connect!", href: "/#connect" }
  ],
  socialLinks: [
    { text: "LinkedIn", href: "https://www.linkedin.com/in/shifaamankwa-gabbey/" },
    { text: "Github", href: "https://github.com/shiiifa" },
    { text: "Email", href: "mailto:shifa.gabbey@ashesi.edu.gh" },
  ],
  socialImage: "/thumbnail.png",
  canonicalURL: "https://shifagabbey.vercel.app",
};

export const SITE_CONTENT: SiteContent = {
  hero: {
    name: "Shifa Amankwa-Gabbey",
    specialty: "Technology | Creativity",
    summary:
      "I'm a Computer Engineering student with a passion for visual design, where I combine creativity, customisation, and technology to bring clarity and impact to digital projects.",
    email: "shifa.gabbey@ashesi.edu.gh",
  },
  experience: [
    {
      company: "Smart Technologies Lab, Ashesi University",
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/hello%2C%20i%E2%80%99m%20shifa%21%20%284%29-NPQ5nn995P6oJgdWGXH5tdTyZgk4Ot.png",
      position: "Undergraduate Research Assistant",
      startDate: "January 2026",
      endDate: "September 2026",
      summary: [
        "Conducting research on deploying trained spiking neural networks (SNNs) onto FPGA hardware for energy-efficient, noise-robust speech recognition.",
        "Conducting a systematic literature review across neuromorphic computing, hardware-software co-design, and speech processing to identify and validate a novel research gap in gradient-trained SNN deployment via automated FPGA porting frameworks.",
        "Investigating the use of hls4ml, an automated high-level synthesis framework, as an alternative to hand-written RTL for deploying spiking convolutional networks, building on prior FPGA/QNN deployment experience with the FINN framework.",
      ],
    },
    {
      company: "Kuapa Kokoo Limited",
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/hello%2C%20i%E2%80%99m%20shifa%21%20%283%29-2vJtixHfhFmuihegPssNcl37N5lTNp.png",
      position: "Management Information Systems Intern",
      startDate: "June 2025",
      endDate: "August 2025",
      summary: [
        "Gained first-time exposure to professional IT systems, database management, and server operations.",
        "Contributed to district-level data reporting, SQL database structuring (via phpMyAdmin), QR code generation with JavaScript, and network/software maintenance",
        "Extended into an attachment role, supporting the development of an asset and inventory tracking system for the company.",
      ],
    },
  ],
  
  projects: [
    {
      name: "STM32 Remote-Controlled Robotic Vehicle",
      summary: "A dual-STM32 robot car controlled by a keypad, with motor drive, LCD status, buzzer, lights, and self-test.",
      linkPreview: "/projects/stm32-robotic-vehicle",
      linkSource: "https://github.com/shiiifa/robovehicle",
      image: "/robovehicle-cover.jpeg",
    },
    {
      name: "IoT Greenhouse Monitoring System",
      summary: "An ESP32 greenhouse monitor sends five sensor readings over MQTT to a Raspberry Pi dashboard for live status, charts, and CSV export.",
      linkPreview: "/projects/iot-greenhouse-monitoring",
      linkSource: "https://github.com/shiiifa/iotgreenhouse",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-11-09%20at%2017.31.55-0szuw58iuGvu6FlfEWxfE65QBP9fM8.jpeg",
    },
    {
      name: "Coin-Operated Washing Machine Digital Control System",
      summary: "A coin-operated washer controller runs timed wash, rinse, and spin cycles with payment and display feedback.",
      linkPreview: "/projects/coin-operated-washing-machine",
      image: "/dsdproject2.png",
    },
    {
      name: "Heart Rate Monitor Using Active Bandpass Filtering",
      summary: "A PPG-based monitor filters optical pulse signals and displays real-time heart rate on an LCD.",
      linkPreview: "/projects/heart-rate-monitor",
      linkSource: "#",
      image: "/heartbeat.png",
    },
    {
      name: "Behaviour-Aware Access Controller",
      summary: "A standalone RFID controller uses a finite state machine to detect and block unusual access behavior.",
      linkPreview: "/projects/behaviour-aware-access-controller",
      linkSource: "https://github.com/shiiifa/Behaviour-Aware-Access-Controller",
      image: "/behavior-aware-access.png",
    },
    {
      name: "Deepfake Audio Detection",
      summary: "A machine learning pipeline for detecting synthetic speech and audio deepfakes using CNN, LSTM, and hybrid models with 98% accuracy.",
      linkPreview: "/projects/deepfake-audio-detection",
      linkSource: "https://github.com/shiiifa/Deepfake-Audio-Detection",
      image: "/deepfake_thumbnail.png",
    },
    {
      name: "Ashesi Multipurpose Reservation System",
      summary: "A centralised platform streamlining student access to campus resources with secure login validation.",
      linkPreview: "/projects/ashesi-multipurpose-reservation-system",
      linkSource: "https://github.com/shiiifa/Multipurpose-Reservation-Platform",
      image: "/multipurpose-reservation-platform.png",
    },
    {
      name: "Cyber Threat Dynamics in VANETs",
      summary: "A mathematical modelling of malware spread in vehicular networks using SEIR-S framework and wireless analysis.",
      linkPreview: "/projects/cyber-threat-dynamics-in-vanets",
      linkSource: "https://github.com/shiiifa/MalwareSimulation",
      image: "/vanets.png",
    },
    {
      name: "Ashesi Student Information System",
      summary: "A propositional logic-based CAMU-inspired prototype for automated course enrolment decisions.",
      linkPreview: "/projects/ashesi-student-information-system",
      linkSource: "https://github.com/shiiifa?tab=repositories",
      image: "/asis.jpg",
    },
    {
      name: "LED-Based Countdown Timer",
      summary: "An Arduino UNO-powered countdown timer with 7-segment LED displays, buzzer, and potentiometer control.",
      linkPreview: "/projects/arduino-buzzer-timer",
      linkSource: "https://lnkd.in/dcDTycNE",
      image: "/the-circuit.png",
    },
    {
      name: "ShellTrivia",
      summary: "GUI-based trivia game with multiple levels, categories, and interactive scoring system.",
      linkPreview: "/projects/shelltrivia",
      linkSource: "https://github.com/shiiifa/ShellTrivia",
      image: "/shell.png",
    },
    {
      name: "Water Release Dynamics of Agricultural Hydrogels",
      summary: "A statistical study of hydrogel-based water release in agriculture.",
      linkPreview: "/projects/hydrogel-soil-analysis",
      linkSource: "#",
      image: "/hydrogel-analysis.png",
    },
  ],

  freelanceProjects: [
    {
      name: "Elmir Portfolio Website",
      summary: "A clean and elegant portfolio website built with HTML and CSS, featuring responsive design and smooth user experience across all devices.",
      image: "/elmir-portfolio.png",
      linkPreview: "#",
      linkSource: "https://elmir-portfolio.vercel.app",
      status: "Completed",
      technologies: ["HTML", "CSS"]
    },
    {
      name: "Obed Babington Portfolio",
      summary: "Modern and responsive portfolio website built with Next.js and Tailwind CSS for a prospective grad student, featuring optimised performance and smooth animations.",
      image: "/clone-ig.png",
      linkPreview: "#",
      linkSource: "https://obedbabington.vercel.app",
      status: "Completed",
      technologies: ["Next.js", "Tailwind CSS", "TypeScript"]
    },
    {
      name: "Senators' Montessori School",
      summary: "School website for Senators' Montessori, showcasing programmes, achievements, and admissions information with a clear, family-friendly design.",
      image: "/elmir-portfolio.png",
      linkPreview: "#",
      linkSource: "https://senatorsmontessori.com",
      status: "Completed",
      technologies: ["Web Design", "Responsive Design"]
    },
    {
      name: "Selasi Nukpe Portfolio",
      summary: "Professional portfolio website for a career coach and higher-education leader, highlighting experience, mentorship work, and career services impact.",
      image: "/clone-ig.png",
      linkPreview: "#",
      linkSource: "https://selasinukpe.vercel.app",
      status: "Completed",
      technologies: ["Next.js", "Tailwind CSS"]
    },
    {
      name: "Gifty Asiedu Portfolio",
      summary: "Personal website for the Director of the Girls' Education Unit, presenting career timeline, advocacy work, research, and contact information.",
      image: "/spotifu.png",
      linkPreview: "#",
      linkSource: "https://giftyasiedu.com",
      status: "Completed",
      technologies: ["Web Design", "Responsive Design"]
    },
    {
      name: "E-commerce Website Design",
      summary: "Custom Shopify theme development and branding for a local retail business, featuring responsive design and integrated payment systems.",
      image: "/shopify-clon.png",
      linkPreview: "#",
      linkSource: "#",
      status: "Coming Soon"
    },
    {
      name: "Portfolio Website Development", 
      summary: "Modern, responsive portfolio website built with Astro and Tailwind CSS, featuring custom animations and optimised performance.",
      image: "/clone-ig.png",
      linkPreview: "#",
      linkSource: "#",
      status: "Coming Soon"
    },
    {
      name: "Mobile App UI/UX Design",
      summary: "Complete UI/UX design for a fitness tracking mobile application, including wireframes, prototypes, and design system.",
      image: "/spotifu.png", 
      linkPreview: "#",
      linkSource: "#",
      status: "Coming Soon"
    }
  ],

  skills: [
    {
      category: "Technical",
      tools: "Programming Languages and Software: Python, Java, HTML, MATLAB, C, VS Code\nHardware Simulation Software: AMD Vivado, Logisim Evolution, Icarus Verilog\nComputer-Aided Design (CAD) Software: SolidWorks, Proteus, Autodesk Fusion 360, KiCad, Wokwi\nPrototyping: 3D Printing, Laser Cutting\nHardware Platforms: Arduino (UNO), ESP32, STM32FO91RC, Artix-7 Basys 3, Raspberry Pi, ATmega328P",
      proficiency: "Intermediate"
    },
    {
      category: "Design & Creative",
      tools: "Graphic Design & Video Editing: Canva, CapCut, TikTok\nUI/UX & Web Tools: Wix, Wordpress, Figma, Vercel, Canva, Netlify, v0\nCreative Writing: Substack, Medium",
      proficiency: "Intermediate"
    },
    {
      category: "Professional",
      tools: "Microsoft Office Suite: Word, Excel, PowerPoint\nResearch: Technical Writing & Documentation\nCollaboration and Project Management Tools: Slack, Notion, Microsoft Teams, Google Workspace",
      proficiency: "Advanced"
    }
  ],

  about: {
    description: `I am a BSc. Computer Engineering student at Ashesi University with a strong passion for visual design.

My work lies at the intersection of creativity, customisation, and technology, where I focus on bringing clarity and impact to digital projects. In my space, technologies are constantly evolving, and I am eager to learn, adapt, and experiment.

From coursework to team projects, I've gained hands-on experience in both engineering principles and digital tools, sharpening my skills in turning complex ideas into accessible and engaging outputs.

Through my ongoing projects and exploration of new technologies, I am building not only technical competence but also a mindset of curiosity, problem-solving, and innovation that will continue to guide my journey as a designer and engineer.`,
    image: "/new-photo.png",
  },
};

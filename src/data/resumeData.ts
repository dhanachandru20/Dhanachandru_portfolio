export const resumeData = {
  personal: {
    name: "Dhanachandru R",
    role: "Computer Science Engineer",
    tagline: "Computer Science Engineering",
    phone: "+91 6382349760",
    email: "chandru2004c@gmail.com",
    location: "Cuddalore, Tamil Nadu",
    linkedin: "linkedin.com/in/dhanachandru-r-b220072a3",
    objective: "Motivated Computer Science Engineering student with hands-on experience in Python, computer vision, and machine learning. Seeking opportunities to apply AI technologies in building intelligent systems that solve real-world problems."
  },
  education: [
    {
      degree: "B.E. Computer Science and Engineering",
      institution: "Krishnasamy College of Engineering and Technology, Cuddalore",
      period: "2022 - Present",
      grade: "CGPA: 7.29/10"
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Krishnasamy Memorial Matriculation Higher Secondary School, Cuddalore",
      period: "2022",
      grade: "62.5%"
    },
    {
      degree: "Secondary School Leaving Certificate (SSLC)",
      institution: "Krishnasamy Memorial Matriculation Higher Secondary School, Cuddalore",
      period: "2020",
      grade: "81.2%"
    }
  ],
  technicalSkills: [
    { name: "Python", icon: "🐍" },
    { name: "MySQL", icon: "🗄️" },
    { name: "YOLO", icon: "👁️" },
    { name: "OpenCV", icon: "📷" },
    { name: "HTML", icon: "🌐" },
    { name: "React.js", icon: "⚛️" }
  ],
  softSkills: [
    "Communication",
    "Research & Analysis Thinking",
    "Team Management",
    "Logical Thinking"
  ],
  tools: ["Git", "GitHub", "Cursor", "Figma", "Adobe Express", "Canva"],
  internship: {
    company: "Blastout Solution",
    role: "Developer Intern",
    responsibilities: [
      "Developed front-end features using React based on Figma designs and contributed to real-time project development.",
      "Improved Python programming skills and explored AI/ML tools such as Hugging Face while working on practical solutions."
    ]
  },
  projects: [
    {
      title: "YOLO Object Detection System",
      description: "Developed a real-time object detection system for images, videos, and live camera streams using YOLO and OpenCV. Accelerated inference using GPU with CUDA, achieving significantly faster performance.",
      tech: ["Python", "YOLO", "OpenCV", "CUDA"],
      status: "Completed",
      category: "AI/ML"
    },
    {
      title: "Purchase & Discount Management System",
      description: "Built a relational database system to manage customer purchases and apply automated discount rules. Designed reusable and scalable discount logic suitable for different business workflows.",
      tech: ["MySQL", "SQL"],
      status: "Completed",
      category: "Database"
    },
    {
      title: "Bike Data Analysis Dashboard",
      description: "Built a React dashboard to track bike expenses and fuel consumption. Integrated Google Sheets API to fetch data and display interactive charts.",
      tech: ["React.js", "Chart.js", "Google Sheets API"],
      status: "Completed",
      category: "Web App"
    }
  ],
  stats: {
    projects: "3+",
    skills: "6+"
  }
};

// Chatbot responses based on resume data
export const chatbotResponses: Record<string, string> = {
  greeting: `Hello! I'm Dhanachandru's AI assistant. I can help you learn about his skills, projects, education, and how to get in touch. What would you like to know?`,
  
  skills: `Dhanachandru is proficient in:
  
**Programming & Databases:** Python, MySQL
**Machine Learning / Computer Vision:** YOLO, OpenCV
**Web Technologies:** HTML, React.js (Basic)
**Tools & Platforms:** Git, GitHub, Cursor, Figma, Adobe Express, Canva

**Soft Skills:**
• Communication
• Research & Analysis Thinking
• Team Management
• Logical Thinking`,

  projects: `Here are Dhanachandru's notable projects:

1. **YOLO Object Detection System** - Real-time object detection for images, videos & live camera streams using YOLO, OpenCV & CUDA GPU acceleration.

2. **Purchase & Discount Management System** - Relational database system for managing customer purchases with automated discount rules using MySQL.

3. **Bike Data Analysis Dashboard** - React dashboard tracking bike expenses & fuel consumption with Google Sheets API integration.`,

  education: `**Education Background:**

• B.E. Computer Science & Engineering (2022-Present)
  Krishnasamy College of Engineering and Technology, Cuddalore
  CGPA: 7.29/10

• HSC - 62.5% (2022)
• SSLC - 81.2% (2020)
Both from Krishnasamy Memorial Matriculation Higher Secondary School, Cuddalore`,

  contact: `**Contact Dhanachandru:**

📧 Email: chandru2004c@gmail.com
📱 Phone: +91 6382349760
📍 Location: Cuddalore, Tamil Nadu
🔗 LinkedIn: linkedin.com/in/dhanachandru-r-b220072a3`,

  experience: `**Professional Experience:**

**Blastout Solution** - Developer Intern
• Developed front-end features using React based on Figma designs and contributed to real-time project development.
• Improved Python programming skills and explored AI/ML tools such as Hugging Face while working on practical solutions.`,

  about: `Dhanachandru R is a motivated Computer Science Engineering student with hands-on experience in Python, computer vision, and machine learning. He is seeking opportunities to apply AI technologies in building intelligent systems that solve real-world problems.`,

  default: `I can tell you about Dhanachandru's:
• Skills & Technologies
• Projects & Work
• Education Background
• Internship Experience
• Contact Information

Just ask about any of these topics!`
};

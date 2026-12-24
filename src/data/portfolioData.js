export const PROFILE = {
  name: 'Nirmal Jangid',
  wordmark: 'NJ',
  role: 'Full-Stack MERN Developer',
  status: 'Available for full-stack roles',
  location: 'Jaipur, Rajasthan, India',
  email: 'jangirsarwan91@gmail.com',
  phone: '+91 9057630642',
  phoneHref: 'tel:+919057630642',
  githubUrl: 'https://github.com/Nirmaljangir91',
  githubLabel: 'github.com/Nirmaljangir91',
  linkedinUrl: 'https://www.linkedin.com/in/nirmal-jangir-48542532a/',
  linkedinLabel: 'linkedin.com/in/nirmal-jangir-48542532a',
  profileImage: '/profile.jpg',
  resumeUrl: '/Nirmal_Jangid_Resume.pdf',
  resumeFilename: 'Nirmal_Jangid_Resume.pdf',
};

export const NAV_LINKS = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'stack', label: 'Stack', href: '#stack' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const ABOUT = {
  eyebrow: '01 / About Me',
  heading: 'A closer look at who I am.',
  bio: [
    "I'm Nirmal Jangid, a motivated MERN Stack Developer with hands-on experience building full-stack web applications using MongoDB, Express.js, React.js, and Node.js. I focus on responsive user interfaces, clean RESTful APIs, frontend–backend integration, and reliable database management with MongoDB and Mongoose.",
    'I have worked for six months as a MERN Stack Developer at Grass Solution, contributing to real-world web development, debugging, testing, and maintainable code improvements using Git and GitHub. I enjoy solving practical problems and continuously leveling up my engineering craft.',
  ],
  experience: [
    {
      role: 'MERN Stack Developer',
      company: 'Grass Solution',
      duration: '6 Months',
      points: [
        'Developed responsive web interfaces and integrated frontend components with RESTful backend APIs.',
        'Assisted with MongoDB database operations, debugging, testing, and code maintainability improvements.',
        'Collaborated and managed source code using Git and GitHub.',
      ],
    },
  ],
  education: [
    {
      degree: 'Bachelor of Technology (BTech), Computer Science',
      institution: 'Bikaner Technical University (BTU)',
    },
    {
      degree: 'Senior Secondary (Class XII)',
      institution: 'Pragati Shikshan Sansthan Sr. Sec. School, Sikar',
    },
    {
      degree: 'Secondary (Class X)',
      institution: 'Pragati Shikshan Sansthan Sr. Sec. School, Sikar',
    },
  ],
  details: [
    { id: 'name', label: 'Full Name', value: 'Nirmal Jangid' },
    { id: 'location', label: 'Location', value: 'Jaipur, Rajasthan, India' },
    { id: 'experience', label: 'Experience', value: 'Grass Solution · 6 Months' },
    { id: 'education', label: 'Education', value: 'BTech, Computer Science (BTU)' },
    { id: 'focus', label: 'Core Stack', value: 'MongoDB, Express, React, Node.js' },
    { id: 'availability', label: 'Availability', value: 'Open to full-stack roles & internships' },
  ],
};

export const PROJECTS = [
  {
    id: 'ping-watch',
    index: '01',
    category: 'Full-Stack Web App',
    title: 'Ping-Watch',
    description:
      'Full-stack uptime and website monitoring application with RESTful backend APIs, automated background health-check workers, downtime alerting, and a responsive latency dashboard.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    githubUrl: 'https://github.com/Nirmaljangir91',
    liveUrl: 'https://github.com/Nirmaljangir91',
    showLiveDemo: true,
    accentMetric: 'Automated health-check workers',
  },
  {
    id: 'shri-siddh-hotel',
    index: '02',
    category: 'Hospitality Frontend',
    title: 'Shri Siddh Hotel',
    description:
      'Modern hospitality web platform built for speed and responsiveness, featuring fluid room showcases, clear booking flows, and mobile-first ergonomics.',
    tags: ['React', 'Vite', 'Tailwind CSS'],
    githubUrl: 'https://github.com/Nirmaljangir91',
    liveUrl: 'https://github.com/Nirmaljangir91',
    showLiveDemo: true,
    accentMetric: 'Sub-second Vite bundle',
  },
  {
    id: 'appointment-booking-backend',
    index: '03',
    category: 'REST API Architecture',
    title: 'Appointment Booking Backend',
    description:
      'Scalable REST API server with authentication and scheduling logic, role-based access control, slot collision prevention, and clean modular routing.',
    tags: ['Node.js', 'Express', 'JWT', 'MongoDB'],
    githubUrl: 'https://github.com/Nirmaljangir91',
    showLiveDemo: false,
    accentMetric: 'JWT auth & conflict checks',
  },
  {
    id: 'ai-video-backend-schema',
    index: '04',
    category: 'Data & Schema Design',
    title: 'AI Video Backend Schema',
    description:
      'Modular backend architecture for AI video generation workflows, structuring relational job queues, asset pipelines, and versioned prompt state.',
    tags: ['Node.js', 'PostgreSQL', 'Prisma'],
    githubUrl: 'https://github.com/Nirmaljangir91',
    showLiveDemo: false,
    accentMetric: 'Normalized Prisma models',
  },
];

export const TECH_STACK = [
  {
    id: 'frontend',
    category: 'Frontend',
    description: 'Accessible, responsive interfaces tuned for fast interaction.',
    skills: ['React', 'Tailwind CSS', 'TypeScript', 'Next.js'],
  },
  {
    id: 'backend',
    category: 'Backend',
    description: 'Structured APIs, auth flows, and reliable server-side logic.',
    skills: ['Node.js', 'Express', 'Prisma', 'REST APIs'],
  },
  {
    id: 'database',
    category: 'Database',
    description: 'Document and relational modeling built for real workloads.',
    skills: ['MongoDB', 'Mongoose', 'PostgreSQL'],
  },
  {
    id: 'tools',
    category: 'Animation & Tools',
    description: 'Smooth motion systems, version control, and deployment.',
    skills: ['GSAP', 'Git', 'GitHub', 'Vercel'],
  },
];

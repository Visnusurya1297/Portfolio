export const portfolioData = {
  profile: {
    brandName: 'Visnusurya',
    greeting: 'Hello',
    introName: "I'm Visnusurya",
    roleTitle: 'React.js Full-Stack Developer',
    location: 'Karaikudi, Tamil Nadu, India',
    phone: '+91 8883937607',
    email: 'visnusurya91697@gmail.com',
    // Drop your portrait file into /public/profile.jpg and set this to '/profile.jpg'
    profileImage: '',
    summary:
      'React.js Full-Stack Developer with 3+ years of software development experience building responsive web applications and enterprise dashboard modules. Skilled in React.js, JavaScript, Redux Toolkit, C#, REST APIs, SignalR, JWT authentication, role-based access control (RBAC), and MS SQL Server.',
    extendedBio:
      'Experienced in developing reusable UI components, integrating frontend applications with backend services, implementing real-time communication, and maintaining application quality through debugging and code reviews.',
  },

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ],

  techStrip: [
    'HTML5',
    'CSS3',
    'JavaScript',
    'React.js',
    'Redux Toolkit',
    'Bootstrap',
    'C#',
    'REST APIs',
    'SignalR',
    'SQL Server',
    'Git',
    'GitHub',
  ],

  services: [
    {
      id: 'frontend-dev',
      title: 'Frontend & UI Development',
      subtitle: 'React.js, JavaScript (ES6+), Redux Toolkit, HTML5, CSS3 & Bootstrap',
      iconType: 'monitor',
    },
    {
      id: 'fullstack-api',
      title: 'Backend APIs & Real-Time Apps',
      subtitle: 'C# RESTful APIs, SignalR Messaging, Axios, JWT & RBAC',
      iconType: 'api',
    },
    {
      id: 'database-state',
      title: 'Database & Dashboard Modules',
      subtitle: 'Microsoft SQL Server, SQLite, Reusable Components & Code Quality',
      iconType: 'database',
    },
  ],

  stats: [
    { value: '3', suffix: '+', label: 'Years of Software\nExperience' },
    { value: '4', suffix: '+', label: 'Key Full-Stack &\nWeb Projects' },
    { value: '15', suffix: '+', label: 'Core Stack &\nEngineering Tools' },
  ],

  skillCategories: [
    {
      category: 'Frontend',
      items: [
        'React.js',
        'JavaScript (ES6+)',
        'Redux Toolkit',
        'HTML5',
        'CSS3',
        'Bootstrap',
        'Responsive Web Design',
      ],
    },
    {
      category: 'Backend & APIs',
      items: [
        'C#',
        'RESTful APIs',
        'SignalR',
        'Axios',
        'JWT Authentication',
        'Role-Based Access Control (RBAC)',
      ],
    },
    {
      category: 'Databases',
      items: ['Microsoft SQL Server', 'SQLite'],
    },
    {
      category: 'Tools & Core Practices',
      items: [
        'Git',
        'GitHub',
        'Visual Studio',
        'Visual Studio Code',
        'Postman',
        'Reusable Components',
        'API Integration',
        'State Management',
        'Debugging',
        'Error Handling',
        'Code Reviews',
      ],
    },
  ],

  projectFilters: ['All', 'React.js', 'Full-Stack', 'Redux Toolkit', 'REST APIs'],

  projects: [
    {
      id: 'enterprise-platform',
      title: 'Enterprise User Management & Communication Platform',
      category: 'Full-Stack',
      tags: ['React.js', 'Full-Stack', 'REST APIs'],
      technologies: ['React.js', 'C#', 'SQL Server', 'SignalR', 'JWT'],
      highlights: [
        'Worked on an enterprise platform with user administration, department management, announcements, and real-time messaging.',
        'Implemented role-based access and integrated frontend workflows with backend APIs.',
        'Built reusable React components to support consistent UI development across dashboard modules.',
      ],
    },
    {
      id: 'ecommerce-app',
      title: 'E-Commerce Application',
      category: 'Frontend & State',
      tags: ['React.js', 'Redux Toolkit', 'REST APIs'],
      technologies: ['React.js', 'Redux Toolkit', 'Axios', 'REST APIs'],
      highlights: [
        'Developed storefront features including product catalog, shopping cart, and checkout workflows as part of software training and project practice.',
        'Used Redux Toolkit for centralized cart and application state management.',
        'Integrated REST APIs using Axios and handled authentication tokens and API errors.',
      ],
    },
    {
      id: 'oat-team-chat',
      title: 'OAT – Team Management & Chat',
      category: 'Admin & Messaging',
      tags: ['React.js', 'REST APIs'],
      technologies: ['React.js', 'REST APIs'],
      highlights: [
        'Worked on team-member management features in an admin interface.',
        'Developed chat functionality to support communication between administrators and team members.',
      ],
    },
    {
      id: 'foundation-books',
      title: 'Foundation – School Books & Stationery Platform',
      category: 'Web Platform',
      tags: ['React.js', 'REST APIs'],
      technologies: ['React.js', 'REST APIs'],
      highlights: [
        'Contributed to a web platform for browsing and distributing school books and stationery.',
        'Collaborated on user-facing interfaces and functional requirements.',
      ],
    },
  ],

  experience: [
    {
      id: 'kdp-technologies',
      role: 'Software Engineer',
      organization: 'KDP Technologies',
      period: 'Apr 2023 – Present',
      badge: 'Current Role',
      points: [
        'Develop and maintain enterprise dashboard modules supporting user provisioning, department management, and system announcements.',
        'Implemented real-time messaging and notification functionality using SignalR to support communication between platform users.',
        'Developed JWT-based authentication and role-based access control for Platform Admin, Admin, and User roles.',
        'Built and optimized React components and application state management using Redux Toolkit.',
        'Integrated C# REST APIs with React applications and Microsoft SQL Server, including request validation and error handling.',
        'Collaborate with team members through code reviews and Git-based version control.',
      ],
    },
    {
      id: 'karpaga-construction',
      role: 'Site Engineer',
      organization: 'Karpaga Vinayagar Construction',
      period: 'Apr 2020 – Feb 2022',
      badge: 'Earlier Civil Experience',
      points: [
        'Coordinated day-to-day construction activities with contractors and site teams to support project schedules and quality requirements.',
        'Reviewed drawings, monitored work progress, and performed site inspections and quantity checks.',
        'Prepared daily progress updates and supported material, labour, and site documentation.',
      ],
    },
  ],

  trainingAndEducation: [
    {
      id: 'acrosys-training',
      title: 'Full Stack Web Developer Training',
      institution: 'Acrosys Technologies',
      period: 'Oct 2022 – Feb 2023',
      detail: 'Completed 4 months of training in HTML, CSS, JavaScript, and React.js.',
    },
    {
      id: 'be-civil',
      title: 'Bachelor of Engineering (B.E.) in Civil Engineering',
      institution: 'Mount Zion College of Engineering & Technology | Anna University',
      period: '2015 – 2019',
      detail: 'Undergraduate engineering foundation in analytical problem solving and project execution.',
    },
  ],

  languages: [
    { name: 'Tamil', level: 'Native' },
    { name: 'English', level: 'Professional' },
  ],
};

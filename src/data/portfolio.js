// Portfolio content sourced from Jeyamathura Jeyakaneshan's CV.
// To enable a Download CV button, place your PDF at public/cv.pdf and set cvUrl: '/cv.pdf'.

export const PORTFOLIO = {
  brand: {
    initials: 'JM',
    avatarUrl: '/profile.jpeg',
    name: 'Jeyamathura',
    fullName: 'Jeyamathura Jeyakaneshan',
    role: 'CS & Tech Undergraduate · Full-Stack Developer',
    location: 'Sri Lanka',
    availability: 'SEEKING SE / FULL-STACK INTERNSHIP',
    cardId: 'UWU // CS & TECH',
    cardStatus: 'OPEN TO INTERNSHIPS',
  },
  hero: {
    headlinePrefix: 'Building clean ',
    headlineAccent: 'full-stack',
    headlineSuffix: ' web apps.',
    leadPrefix: "I'm ",
    leadHighlight: 'Jeyamathura Jeyakaneshan',
    leadSuffix:
      ', a Computer Science and Technology undergraduate at Uva Wellassa University developing full-stack systems with React, Java, Spring Boot, Django REST Framework, PHP, PostgreSQL, and MySQL.',
    primaryCta: { label: 'View Projects', href: '#projects' },
    secondaryCta: { label: 'Get in touch', href: '#contact' },
  },
  links: {
    github: 'https://github.com/Jeyamathura',
    linkedin: 'https://www.linkedin.com/in/jeyamathura-jeyakaneshan/',
    email: 'mailto:jeyamathurajeyakaneshan@gmail.com',
    emailDisplay: 'jeyamathurajeyakaneshan@gmail.com',
    phone: '+94 76 591 4786 ',
    phoneHref: 'tel:+94765914786',
    cvUrl: '/cv.pdf',
    cvDownloadName: 'Jeyamathura_Jeyakaneshan_CV.pdf',
  },
  quickFacts: [
    { value: '3+ Projects', label: 'Full-Stack Academic & Personal' },
    { value: 'Full-Stack', label: 'React · Spring · Django · PHP' },
    { value: 'PostgreSQL & MySQL', label: 'Relational Database Design' },
    { value: 'Internship', label: 'Software Engineering Focus' },
  ],
  about: {
    eyebrow: '01 // PROFESSIONAL SUMMARY',
    title: 'Engineering practical full-stack systems.',
    leadCopy:
      'Computer Science and Technology undergraduate at Uva Wellassa University with hands-on experience developing full-stack web applications.',
    body: 'I work across React, Java, Spring Boot, Django REST Framework, PHP, PostgreSQL, and MySQL—with solid experience in REST API development, relational database design, JWT authentication, and role-based access control (RBAC). Currently growing practical software engineering skills through academic and personal projects while seeking a Software Engineering / Full-Stack Development Internship.',
    noteTitle: 'Seeking Internship',
    noteBody:
      'Looking for a Software Engineering or Full-Stack Development Internship where I can contribute to backend APIs, database-backed workflows, and responsive React interfaces.',
  },
  skills: {
    eyebrow: '02 // TECHNICAL SKILLS',
    title: 'Languages, frameworks & tools.',
    categories: [
      {
        index: '01',
        title: 'Languages',
        tags: ['Java', 'JavaScript', 'Python', 'PHP', 'C', 'SQL'],
        note: 'Object-oriented programming & relational queries.',
      },
      {
        index: '02',
        title: 'Frontend',
        tags: ['React.js', 'HTML5', 'CSS3', 'Bootstrap', 'Vite'],
        note: 'Responsive interfaces and modern component flows.',
      },
      {
        index: '03',
        title: 'Backend & Databases',
        tags: [
          'Spring Boot',
          'Django',
          'Django REST Framework',
          'PostgreSQL',
          'MySQL',
        ],
        note: 'RESTful APIs, schema design, and server logic.',
      },
      {
        index: '04',
        title: 'Concepts & Tools',
        tags: [
          'RESTful APIs',
          'JWT Authentication',
          'RBAC',
          'OOP',
          'Database Design',
          'Git',
          'GitHub',
          'Postman',
          'Visual Studio Code',
        ],
        note: 'Security, API testing, and version control.',
      },
    ],
  },
  projects: {
    eyebrow: '03 // PROJECTS',
    title: 'Academic & personal builds.',
    items: [
      {
        number: '01',
        meta: 'Full-Stack Developer',
        title: 'RetailCore – Smart Retail Management System',
        description:
          'Developing a retail management system for electrical and electronics store operations, covering administration, cashier, credit-customer, and guest workflows.',
        tags: ['React', 'Java 21', 'Spring Boot', 'PostgreSQL', 'JWT Authentication', 'RBAC'],
        features: [
          'Building backend services with Spring Boot and PostgreSQL, including REST APIs and role-based access control.',
          'Implementing invoice-related functionality and product-demand forecasting endpoints to support inventory planning.',
          'Working with JWT-based authentication, application security, and real-time notifications.',
        ],
        linkLabel: 'GitHub Repository',
        href: 'https://github.com/Jeyamathura',
        caption: 'RETAILCORE // POS & ERP',
      },
      {
        number: '02',
        meta: 'Full-Stack Developer',
        title: 'Garage Service Management System',
        description:
          'Developing a web-based system to manage garage service operations using a React frontend and Django REST API backend.',
        tags: ['React', 'Django REST Framework', 'MySQL', 'SimpleJWT'],
        features: [
          'Integrating frontend workflows with backend endpoints and a MySQL relational database.',
          'Implementing token-based authentication using SimpleJWT.',
        ],
        linkLabel: 'GitHub Repository',
        href: 'https://github.com/Jeyamathura',
        caption: 'GARAGE // SERVICE OPS',
      },
      {
        number: '03',
        meta: 'Full-Stack Developer',
        title: 'KindLoop – Web Application',
        description:
          'Developing a full-stack web application with a React and Vite frontend, PHP backend, and MySQL database.',
        tags: ['React', 'Vite', 'PHP', 'MySQL'],
        features: [
          'Connecting frontend features to backend functionality through application APIs and database operations.',
        ],
        linkLabel: 'GitHub Repository',
        href: 'https://github.com/Jeyamathura',
        caption: 'KINDLOOP // WEB APP',
      },
    ],
  },
  experience: {
    eyebrow: '04 // LEADERSHIP & VOLUNTEER EXPERIENCE',
    title: 'Community & leadership.',
    items: [
      {
        period: '2026 — Present',
        badge: 'LEADERSHIP & VOLUNTEER',
        role: 'Executive Committee Member – Editorial Member',
        organization: 'IEEE Women in Engineering (WIE) Affinity Group · Uva Wellassa University',
        highlights: [
          'Create engaging captions and content to promote WIE events, activities, and initiatives.',
          'Support communication strategies to highlight the contributions and impact of women in STEM.',
          'Collaborate with executive committee members to strengthen community outreach, communication, and engagement.',
        ],
      },
    ],
  },
  education: {
    eyebrow: '05 // EDUCATION & CERTIFICATIONS',
    title: 'Academic background.',
    cards: [
      {
        tag: '2023 — PRESENT · BADULLA, SRI LANKA',
        title: 'BSc (Hons.) in Computer Science and Technology',
        institution: 'Uva Wellassa University of Sri Lanka',
        period: 'CGPA: 3.86 / 4.0',
      },
      {
        tag: '2022 · JAFFNA, SRI LANKA',
        title: 'GCE Advanced Level – Physical Science Stream (Mathematics)',
        institution: 'J/Chavakachcheri Hindu College',
        period: 'Combined Mathematics: A · Physics: B · Chemistry: C',
      },
    ],
    certEyebrow: 'CERTIFICATIONS',
    certHeading: 'Hackathons & activities.',
    certifications: [
      'UVAXTREME1.0 Hackathon – Participant, Uva Wellassa University (2024)',
    ],
  },
  contact: {
    eyebrow: '06 // CONTACT',
    title: "Let's connect.",
    description:
      'Open to Software Engineering and Full-Stack Development Internship opportunities. Reach out by email, phone, or GitHub.',
    ctaLabel: 'Send an Email',
  },
};

// Central Portfolio Data — Edit here or use the built-in "Edit Portal" in the browser.
window.DEFAULT_PORTFOLIO_DATA = {
  profile: {
    brandMark: 'SK',
    name: 'Sumit Keshri',
    availability: 'Open to Engineering & AI Internships',
    heroPrefix: 'Building',
    heroHighlight1: 'clean web interfaces',
    heroMiddle: '& researching',
    heroHighlight2: 'trustworthy AI',
    heroSuffix: 'systems.',
    summary:
      'I’m Sumit Keshri, a first-year B.Tech (CSE – Artificial Intelligence) student at Rungta International Skill University. I combine hands-on React frontend & startup product development with early academic research in generative AI, agentic workflows, and multi-agent security.',
    location: 'Bhilai / Simdega, India',
    email: 'sumitkeshri303@gmail.com',
    phone: '+91 6203516279',
    githubUrl: 'https://github.com/Sumitkeshri3075',
    githubLabel: 'github.com/Sumitkeshri3075',
    linkedinUrl: 'https://www.linkedin.com/in/sumit-keshri-29b29842b',
    linkedinLabel: 'linkedin.com/in/sumit-keshri-29b29842b',
    degreeBadge: 'B.Tech CSE (AI) ’30',
    coreStack: 'React, JavaScript (ES6+), Python, Java, C++',
    researchFocus: 'Generative AI, Agentic Loops, Physics-Informed ML',
    securityFocus: 'AI Agent Hijack & Multi-Agent Workflows (EC-Council)'
  },
  metrics: [
    { value: '1', label: 'SocProS (IIT Roorkee) Paper Submission' },
    { value: '4', label: 'IEEE Shastrarth Selected Papers' },
    { value: '3', label: 'Web & Startup Builds' },
    { value: '5', label: 'Verified Industry Certifications' }
  ],
  projects: [
    {
      id: 'campus-connect',
      role: 'Frontend Developer',
      status: 'Active',
      statusType: 'default',
      title: 'Campus Connect',
      summary:
        'A role-based academic web portal built for the Department of SOCSE featuring dedicated Student and Teacher authentication flows and administrative workflows.',
      highlights: [
        'Separate Student and Teacher login interfaces with role-tailored views.',
        'Modules for user profiles, office room updates, consultation hours, and timetables.',
        'Streamlined correction requests and student feedback reporting.'
      ],
      stack: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Git/GitHub'],
      has3dPreview: false
    },
    {
      id: 'shopsite',
      role: 'Co-Founder / Developer',
      status: 'Startup',
      statusType: 'default',
      title: 'Shopsite Startup',
      summary:
        'Co-founding and engineering an e-commerce platform concept focused on frictionless product discovery, clean storefront layouts, and iterative user-flow optimization.',
      highlights: [
        'Led core frontend architecture and UI layout decisions from concept to prototype.',
        'Designed user-friendly storefronts prioritizing fast product discovery.',
        'Drove product roadmap planning and iterative feature testing.'
      ],
      stack: ['React', 'JavaScript (ES6+)', 'Responsive CSS', 'UI Architecture'],
      has3dPreview: false
    },
    {
      id: '3d-shopping',
      role: 'Frontend Developer',
      status: 'In Progress',
      statusType: 'progress',
      title: '3D Animation Shopping Website',
      summary:
        'An interactive e-commerce storefront integrating real-time 3D web animations and smooth spatial transitions for modern product browsing across viewports.',
      highlights: [
        'Interactive 3D product showcases with smooth CSS/WebGL transitions.',
        'Responsive layout architecture engineered for desktop and mobile viewports.'
      ],
      stack: ['React', '3D Web Animation', 'JavaScript', 'HTML5 / CSS3'],
      has3dPreview: true
    }
  ],
  research: {
    papers: [
      {
        id: 'socpros-2026',
        venue: 'SocProS 2026 · IIT Roorkee',
        status: 'Submitted Research Paper',
        year: '2026',
        title:
          '“Modern Artificial Intelligence and Machine Learning: Generative Synthesis, Agentic Loops, Language Scaling, and Physics-Informed Trustworthy Systems.”',
        abstract:
          'Explores modern AI/ML paradigms across generative synthesis, autonomous agentic workflows, large language model scaling laws, and physics-informed trustworthy systems designed for reliability in real-world engineering environments.',
        tags: ['Generative Synthesis', 'Agentic Loops', 'LLM Scaling', 'Physics-Informed ML'],
        bibtex: `@inproceedings{keshri2026modern,\n  title={Modern Artificial Intelligence and Machine Learning: Generative Synthesis, Agentic Loops, Language Scaling, and Physics-Informed Trustworthy Systems},\n  author={Keshri, Sumit},\n  booktitle={Proceedings of SocProS (IIT Roorkee)},\n  year={2026},\n  note={Submitted Research Paper}\n}`
      }
    ],
    conference: {
      venue: 'Shastrarth Conference 2026 · IEEE Council',
      status: '4 Papers Selected',
      year: '2026',
      title: 'Interdisciplinary Research Selections — Rungta International Skill University',
      intro: "Four research papers selected across four distinct interdisciplinary tracks at the IEEE Council's Shastrarth Conference:",
      tracks: [
        { num: '01', title: 'Sustainable Energy, Materials & Infrastructure', desc: 'Integrated Green Hydrogen Project' },
        { num: '02', title: 'Life Sciences, Biotechnology & Mathematical Sciences', desc: 'Interdisciplinary Computational Track' },
        { num: '03', title: 'Management, Sustainability, Law & Leadership', desc: 'Technology Governance & Policy Track' },
        { num: '04', title: 'Electrical, Electronics & Intelligent Systems', desc: 'Smart Systems & Automation Track' }
      ]
    }
  },
  skills: [
    {
      icon: '⌘',
      category: 'Frontend & Web',
      items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React', 'Responsive UI Design', '3D Web Animation']
    },
    {
      icon: '{ }',
      category: 'Programming Languages',
      items: ['Python', 'Java', 'C++']
    },
    {
      icon: '◈',
      category: 'AI, Security & Data',
      items: ['Generative AI', 'Agentic Workflows', 'Physics-Informed ML', 'Multi-Agent Security', 'Data Analytics & Visualization']
    },
    {
      icon: '⚙',
      category: 'Tools & Workflow',
      items: ['Git', 'GitHub', 'VS Code']
    }
  ],
  education: {
    degree: 'Bachelor of Technology (B.Tech)',
    expected: 'Expected 2030',
    major: 'Computer Science & Engineering (Artificial Intelligence) · 1st Semester',
    school: 'Rungta International Skill University — Bhilai, Chhattisgarh',
    department: 'Affiliated with the Department of SOCSE (School of Computer Science and Engineering)'
  },
  certifications: [
    { title: 'Anatomy of an AI Agent Hijack: Breaking Multi-Agent Workflows', issuer: 'EC-Council', tag: 'AI Security' },
    { title: 'Google Data Analytics', issuer: 'Coursera', tag: 'Data' },
    { title: 'Python Programming', issuer: 'Coursera', tag: 'Python' },
    { title: 'Web Development & Data Analytics Certification', issuer: 'Saylor.org', tag: 'Web & Data' },
    { title: 'Python Certification', issuer: 'Saylor.org', tag: 'Python' }
  ]
};


export const args = {
  name: 'Muhammed Faisal',
  role: 'Software Engineer',
  location: 'Dubai, UAE',
  github: 'https://github.com/Faisal-khan433',
  linkedin: 'https://www.linkedin.com/in/muhammed-faisal1',
  phone: '+971 58 800 2841',
}

export const status = {
  open: {
    label: 'Ready for Immediate Onboarding',
    dot: 'bg-success',
    text: 'text-success',
  },
  interviewing: {
    label: 'Selectively interviewing',
    dot: 'bg-amber-500',
    text: 'text-amber-700',
  },
  unavailable: {
    label: 'Not looking right now',
    dot: 'bg-muted',
    text: 'text-body',
  },
}

export const NAV = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
]

export const FACTS = [
  { label: 'Years Experience', value: '2+' },
  { label: 'Projects', value: '6+' },
  { label: 'Students Mentored', value: '100+' },
]

export const SKILLS = [
  {
    label: 'Languages',
    items: [
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3',
      'SQL',
    ],
  },
  {
    label: 'Frontend',
    items: [
      'React.js',
      'Next.js',
      'JSX',
      'React Hooks',
      'React Router',
      'Redux',
      'React Redux',
      'Tailwind CSS',
      'Responsive UI',
    ],
  },
  {
    label: 'Backend',
    items: [
      'Node.js',
      'Express.js',
      'REST API Development',
      'Middleware',
    ],
  },
  {
    label: 'Databases & APIs',
    items: [
      'MySQL',
      'MongoDB',
      'Mongoose',
      'MongoDB Atlas',
      'REST APIs',
      'Axios',
      'AJAX',
      'Socket.IO',
    ],
  },
  {
    label: 'Tools & Deployment',
    items: [
      'Git',
      'GitHub',
      'Vite',
      'npm',
      'Webpack',
      'Chrome DevTools',
      'Vercel',
      'Render',
      
      
    ],
  },
 
]

export const EXPERIENCE = [
 
{
  period: 'Oct 2025 — Sep 2026',
  title: 'Software Engineer',
  company: 'Stack Matrix',
  summary:
    'Engineered and maintained frontend features for a production-scale B2B marketplace using Next.js and React.js.',
  highlights: [
    'Developed Help Center, Privacy Policy, and Terms & Conditions modules to improve user access to platform information and support resources.',
    'Integrated FAQ APIs to enable dynamic content updates and reduce manual content maintenance.',
    'Built and deployed a buyer-side notification modal to improve visibility of important platform updates.',
  ],
  stack: 'Next.js · React.js · Tailwind Css',
},


{
  period: 'Jul 2024 — Sep 2025',
  title: 'Software Engineer',
  company: 'Codexa Labs',
  summary:
    'Independently developed and integrated core website pages, taking ownership of frontend implementation and user experience.',
  highlights: [
    "Rebuilt the company's WordPress-based website into a custom-coded solution using HTML, CSS, JavaScript, and Bootstrap to provide greater flexibility for future enhancements and frontend customization.",
    'Designed responsive user interfaces optimized for desktop, tablet, and mobile devices, ensuring a consistent experience across screen sizes.',
    "Modernized the website's design to better align with the company's professional branding objectives.",
  ],
  stack: 'JavaScript · React.js · Bootstrap',
}

]


export const PROJECTS = [
  {
    type: 'Team Project · Dec 2024 — May 2025',
    title: 'Online Travel Agency',
    image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    github: 'https://github.com/Faisal-khan433',
    summary:
      'Contributed to a travel booking platform featuring hotel listings, tour packages, pricing details, and booking workflows. Built reusable React components and modular UI sections, with search and filtering functionality to help users discover travel options.',
    result: 'Travel booking platform',
    stack: ['React.js', 'Tailwind CSS'],
  },
  {
    type: 'Personal Project · Aug 2024 — Oct 2024',
    title: 'AI Voice Assistant Web App',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
    github: 'https://github.com/Faisal-khan433',
    summary:
      'Integrated the Web Speech API to enable speech recognition and voice-based interaction. Implemented browser automation features for web search, website navigation, and utility commands through voice interactions.',
    result: 'Voice-based web interaction',
    stack: ['JavaScript', 'Web Speech API'],
  },
]

export const EDUCATION = [
  {
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Computer Science and Engineering',
    institution: 'Sobhasaria Engineering College',
    university: 'BTU University',
    year: '2025',
    result: 'CGPA: 8.18 / 10',
  },
]

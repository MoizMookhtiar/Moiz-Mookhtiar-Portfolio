
import { Experience, Project, Publication, Volunteering } from './types';

export const PERSONAL_INFO = {
  name: "Moiz Mookhtiar",
  role: "Computer Science Student & AI Researcher",
  location: "Mumbai, India",
  email: "moizmookhtiar@gmail.com",
  linkedin: "https://www.linkedin.com/in/moiz-mookhtiar-9311301b5/",
  github: "https://github.com/MoizMookhtiar",
  about: "Computer Science student with strong interests in machine learning, problem-solving, and innovation. Driven to build a career that combines technical depth, leadership, and real-world impact. I have hands-on experience in neural network experimentation, memory-infused learning models, and optimization, supported by a strong academic curiosity for how AI can learn, adapt, and evolve.",
  education: {
    period: "10/10/2022 – CURRENT",
    degree: "Bachelor of Technology (B.Tech)",
    college: "D.J Sanghvi College of Engineering",
    field: "Software and applications development and analysis"
  }
};

export const TECH_STACK = {
  ai_ml: ["Python", "PyTorch", "TensorFlow", "Sentence-BERT", "Scikit-learn", "Faiss (Vector Search)", "LLMs"],
  frontend: ["React", "TypeScript", "Tailwind CSS", "Flutter", "Redux", "Framer Motion", "Power BI"],
  backend: ["Node.js", "Express", "Python (FastAPI)", "AWS", "Drizzle ORM"],
  dbms: ["PostgreSQL", "MySQL", "SQL", "Firebase", "Vector Databases"]
};

export const EXPERIENCES: Experience[] = [
  {
    id: 'exp-1',
    company: 'FABCOOL',
    role: 'Software Development Intern',
    period: '2025',
    location: 'Mumbai, India',
    points: [
      'Helped in the development of the dashboard and database management process using AWS for the website of the company.',
      'Redesigned chat file format and implemented backward compatibility for search.'
    ]
  },
  {
    id: 'exp-2',
    company: 'AB PRINTS',
    role: 'Data Analyst Intern',
    period: '2024',
    location: 'Mumbai, India',
    points: [
      'Developed and maintained ETL pipelines to process and transform large datasets using SQL and Python.',
      'Optimized database performance by writing efficient SQL queries, indexing strategies, and data normalization.',
      'Created interactive dashboards in Power BI to track KPIs and visualize trends.'
    ]
  },
  {
    id: 'exp-3',
    company: 'MOHAMMEDALI AND SONS',
    role: 'Business Development Intern',
    period: '2023',
    location: 'Mumbai, India',
    points: [
      'Implemented a streamlined process for gathering business requirements, reducing project delivery time by 15%.',
      'Developed and implemented a standardised reporting framework for key performance metrics.'
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'Aethra',
    period: '2025',
    description: 'Designed and implemented an AI-driven research tool combining LLMs with document retrieval to generate concise, source-backed summaries. Built features for multi-format input, semantic search, and a memory layer.',
    techStack: ['TypeScript', 'React', 'Tailwind', 'Node.js', 'Drizzle'],
    link: 'https://github.com/MoizMookhtiar/Aethra',
    prompt: 'High-end 3D architectural render of floating semi-transparent glass layers in a dark void, soft glowing blue light edges, cinematic lighting, ultra-minimalist tech aesthetic, 8k, bokeh.'
  },
  {
    id: 'proj-2',
    title: 'VeinsVault',
    period: '2025',
    description: 'Developed Veins Vault, a cross-platform fitness application focused on user activity tracking and performance insights.',
    techStack: ['Flutter', 'TypeScript', 'Firebase', 'Node.js', 'Redux'],
    prompt: 'Abstract 3D visualization of biometric data streams, glowing red and white pulse waves on deep black background, macro photography style, extreme depth of field, hyper-realistic.'
  }
];

export const PUBLICATIONS: Publication[] = [
  {
    id: 'pub-1',
    title: 'Redefining Artificial Intelligence: Memory Infused AI Training Models',
    year: '2025',
    journal: 'WCAIAAA',
    authors: 'Moiz Mookhtiar, Husain Cyclewala, et al.',
    description: 'Developed a practical memory system storing vector embeddings to reduce training convergence time by 40-60%.',
    prompt: 'Conceptual art of a crystalline geometric neural network, translucent white prism structures with golden energy cores, deep shadow, clean minimalist background, 8k render.'
  }
];

export const VOLUNTEERING: Volunteering[] = [
  {
    id: 'vol-1',
    organization: 'Rotaract Club Of Mumbai Nova',
    period: '2024 – CURRENT',
    location: 'Mumbai, India',
    description: 'Actively involved in Rotaract with a focus on leadership, community development, and youth empowerment. Contributed to organizing social impact initiatives.'
  }
];

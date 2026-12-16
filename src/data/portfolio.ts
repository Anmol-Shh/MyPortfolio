import type { PortfolioData } from '../types'

export const portfolioData: PortfolioData = {
  name: 'Anmol Sharma',
  title: 'Software Developer',
  tagline:
    'Backend-focused Software Developer engineering real-time WebSocket infrastructure, memory-safe data pipelines, and reliable production APIs.',
  location: 'Gurugram, India',
  availability: 'Software Developer · Aspia Infotech',
  resumeUrl: '/resume.pdf',

  heroHighlights: [
    {
      metric: '10 Lakh+',
      label: 'CSV/Excel records imported cleanly via 2k–5k batching, staging tables & transactions',
    },
    {
      metric: '11m → 3m',
      label: 'Queue processing latency reduced using prioritized Redis & Horizon workers',
    },
    {
      metric: '150+',
      label: 'Data Structures & Algorithms problems solved across LeetCode & GeeksforGeeks',
    },
  ],

  about: {
    bio: [
      'I am a Software Developer at Aspia Infotech in Gurugram, focused on backend engineering, distributed job queues, and production reliability. I own real-time notification infrastructure built on WebSockets, Redis, and Docker, and redesigned large-scale CSV/Excel import pipelines to handle 10 lakh+ records within predictable memory limits.',
      'In production, I use Sentry telemetry to pinpoint N+1 queries and redundant database round-trips, tune Redis/Horizon worker pools to cut queue delays from roughly 11 minutes to 3 minutes, and partner directly with clients to diagnose and ship fixes across live environments.',
    ],
    photoUrl: '/ProfessionalPIC.png',
    education: [
      {
        institution: 'Graphic Era University',
        degree: 'Bachelor of Technology in Computer Engineering',
        period: 'Sept. 2020 – July 2024',
        grade: 'CGPA 8.26',
        location: 'Dehradun, Uttarakhand',
      },
    ],
  },

  skills: [
    // Languages
    { name: 'Java', icon: 'devicon-java-plain', category: 'languages' },
    { name: 'C++', icon: 'devicon-cplusplus-plain', category: 'languages' },
    { name: 'Python', icon: 'devicon-python-plain', category: 'languages' },
    { name: 'JavaScript', icon: 'devicon-javascript-plain', category: 'languages' },

    // Backend
    { name: 'Laravel', icon: 'devicon-laravel-plain', category: 'backend' },
    { name: 'REST APIs', icon: 'devicon-fastapi-plain', category: 'backend' },
    { name: 'MySQL', icon: 'devicon-mysql-plain', category: 'backend' },
    { name: 'Redis', icon: 'devicon-redis-plain', category: 'backend' },
    { name: 'WebSockets', category: 'backend' },

    // Tools & Technologies
    { name: 'Git', icon: 'devicon-git-plain', category: 'tools' },
    { name: 'Postman', icon: 'devicon-postman-plain', category: 'tools' },
    { name: 'Linux', icon: 'devicon-linux-plain', category: 'tools' },
    { name: 'Docker', icon: 'devicon-docker-plain', category: 'tools' },
    { name: 'CI/CD', icon: 'devicon-github-original', category: 'tools' },

    // Core CS
    { name: 'Data Structures & Algorithms', category: 'core-cs' },
    { name: 'OOP', category: 'core-cs' },
    { name: 'Problem Solving', category: 'core-cs' },
  ],

  problemSolvingStats: 'Solved 150+ Data Structures and Algorithms problems across LeetCode and GeeksforGeeks.',

  engineeringHighlights: [
    {
      title: 'Problem Solving',
      description: 'Solved 150+ Data Structures and Algorithms problems across LeetCode and GeeksforGeeks.',
    },
    {
      title: 'Performance Optimization',
      description:
        'Identified and eliminated N+1 query patterns and redundant database logic across controllers and background jobs using Sentry telemetry.',
    },
    {
      title: 'Scalable Systems',
      description:
        'Architected high-volume import workflows using 2k–5k record batching, staging tables, and parallel Redis/Horizon queue execution.',
    },
    {
      title: 'Production Engineering',
      description:
        'Investigated and resolved live client-environment issues across REST APIs, relational databases, queue workers, and Dockerized services.',
    },
  ],

  experience: [
    {
      company: 'Aspia Infotech',
      title: 'Software Developer',
      period: 'July 2025 – Present',
      location: 'Gurugram, India',
      achievements: [
        'Owned the implementation of a real-time notification system using WebSockets, Redis, and Docker, enabling push-based updates and reducing reliance on database polling.',
        'Redesigned large-scale CSV/Excel import processing to support 10 lakh+ records without memory exhaustion, combining 2,000–5,000 record batching, staging tables, Redis/Horizon workers, optimized joins/indexing, and transactional writes.',
        'Built row-level import validation and transactional failure isolation so invalid records are skipped safely while generating detailed TXT reports with failed columns, reasons, and corrective actions.',
        'Used Sentry to surface and resolve N+1 queries, redundant database operations, and complex controller/job logic, improving data-access patterns and lowering server overhead.',
        'Distributed queue workloads across multiple Redis/Horizon workers and prioritized import jobs, cutting processing delays from approximately 11 minutes to 3 minutes.',
        'Collaborated directly with clients and stakeholders to scope requirements, debug environment-specific issues, and deliver production fixes.',
      ],
    },
  ],

  projects: [
    {
      id: 'moonlit-threads',
      name: 'Moonlit Threads',
      subtitle: 'Cloud-Hosted E-Commerce Platform',
      period: 'Jan 2025 – April 2025',
      focus: 'RBAC security · Direct-to-S3 signed URLs · Service separation',
      description:
        'Cloud-hosted MERN e-commerce platform designed so media uploads and catalog reads stay fast under load—pairing JWT role-based access control with signed AWS S3 URLs and API-tested image categorization endpoints.',
      highlights: [
        'Enforced JWT authentication and role-based access control separating storefront users and admin inventory operations.',
        'Offloaded product media storage and delivery to AWS S3 using signed URLs to keep application APIs lightweight and secure.',
        'Added automated backend API tests for image categorization endpoints and prototyped a microservices split in Java and Node.js.',
      ],
      architecture: ['React + Tailwind + GSAP', 'Express & JWT RBAC', 'MongoDB', 'AWS S3 Signed URLs'],
      techStack: [
        { name: 'MongoDB', category: 'tool' },
        { name: 'Express.js', category: 'framework' },
        { name: 'React', category: 'framework' },
        { name: 'Node.js', category: 'framework' },
        { name: 'Tailwind CSS', category: 'framework' },
        { name: 'Lenis', category: 'tool' },
        { name: 'GSAP', category: 'tool' },
        { name: 'AWS S3', category: 'cloud' },
      ],
      githubUrl: 'https://github.com/Anmol-Shh/Moonlit_Threads_Frontend',
      liveUrl: 'https://moonlit-threads-frontend.vercel.app/',
      featured: true,
    },
    {
      id: 'movie-recommender',
      name: 'Movie Recommender System',
      subtitle: 'Content-Based Recommendation Engine',
      period: 'Aug 2024 – Sept 2024',
      focus: 'Metadata feature engineering · Cosine similarity · Live TMDb API',
      description:
        'Content-based film discovery engine built in Python that turns multi-attribute movie metadata into weighted similarity vectors for fast, explainable recommendations.',
      highlights: [
        'Engineered normalized metadata features across genres, keywords, cast, and crew with Pandas and NumPy before ranking with cosine similarity.',
        'Integrated the TMDb API to hydrate real-time movie posters inside an interactive Streamlit interface.',
      ],
      architecture: ['Pandas & NumPy', 'Feature Engineering + Cosine Similarity', 'TMDb API', 'Streamlit UI'],
      techStack: [
        { name: 'Python', category: 'language' },
        { name: 'Pandas', category: 'tool' },
        { name: 'NumPy', category: 'tool' },
        { name: 'Scikit-learn', category: 'tool' },
        { name: 'Streamlit', category: 'framework' },
      ],
      githubUrl: 'https://github.com/Anmol-Shh/MovieRecommendationSystem',
      liveUrl: 'https://anmol-shh-movierecommendationsystem-main-ngcn8q.streamlit.app/',
      featured: false,
    },
  ],

  contact: {
    email: 'anmolsharma6503@gmail.com',
    phone: '+91-9027192606',
    linkedinUrl: 'https://www.linkedin.com/in/anmol-shharma/',
    githubUrl: 'https://github.com/Anmol-Shh/',
  },
}

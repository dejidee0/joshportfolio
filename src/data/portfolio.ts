import { Project, Skill, TimelineItem, Testimonial } from '../types';

import mostoreImg from '../images/mostore.png';
import litsImg from '../images/lits.png';
import nairaImg from '../images/naira.png';

export const projects: Project[] = [
  {
    id: 'mostore',
    title: 'MOSTORE',
    description: 'Enterprise-grade auto parts e-commerce platform with integrated secure checkout, admin dashboard, and next-gen UX.',
    longDescription: 'A comprehensive e-commerce solution for automotive parts featuring advanced search capabilities, real-time inventory management, and secure payment processing.',
    technologies: ['ASP.NET Core', 'React', 'MSSQL', 'Stripe API', 'Azure', 'Docker', 'Entity Framework'],
    features: [
      'Secure checkout system with Stripe integration',
      'Real-time inventory management',
      'Advanced product search and filtering',
      'Comprehensive admin dashboard',
      'Mobile-responsive design',
      'Multi-payment gateway support'
    ],
    contributions: [
      'Architected and built the core e-commerce backend APIs',
      'Implemented secure payment processing with Stripe',
      'Designed the admin dashboard and inventory management system',
      'Led the migration to microservices architecture',
      'Established CI/CD pipeline with Azure DevOps'
    ],
    achievements: [
      'Reduced transaction processing time by 40%',
      'Scaled to handle 10,000+ products efficiently',
      'Achieved 99.9% uptime in production'
    ],
    imageUrl: mostoreImg,
    liveUrl: 'https://mostore-one.vercel.app',
    githubUrl: '#'
  },
  {
    id: 'litwaypicks',
    title: 'LitwayPicks',
    description: 'AI-curated deals and marketplace platform connecting shoppers to exclusive offers with dynamic recommendations.',
    longDescription: 'An intelligent marketplace leveraging AI algorithms to curate personalized deals and connect users with exclusive offers from various retailers.',
    technologies: ['Node.js', 'React', 'MongoDB', 'REST API', 'Redis', 'JWT', 'WebSocket'],
    features: [
      'AI-powered deal curation algorithm',
      'Real-time notifications system',
      'User preference learning',
      'Dynamic recommendation engine',
      'Social sharing capabilities',
      'Advanced analytics dashboard'
    ],
    contributions: [
      'Built the AI recommendation engine backend',
      'Designed and implemented REST API architecture',
      'Created real-time notification system',
      'Developed user authentication and authorization',
      'Integrated multiple third-party deal APIs'
    ],
    achievements: [
      'Improved user engagement by 60%',
      'Processed 50,000+ deals daily',
      'Maintained sub-200ms API response times'
    ],
    imageUrl: litsImg,
    liveUrl: 'https://mostore-one.vercel.app',
    githubUrl: '#'
  },
  {
    id: 'nairatrades',
    title: 'NairaTrades',
    description: 'Next-generation fintech trading platform featuring real-time market analytics, live charts, and automated trading.',
    longDescription: 'A sophisticated fintech platform providing real-time trading capabilities with advanced market analytics, secure authentication, and automated trading features.',
    technologies: ['ASP.NET Core', 'React', 'SignalR', 'MSSQL', 'Azure', 'Redis', 'WebSocket'],
    features: [
      'Real-time market data streaming',
      'Interactive trading charts',
      'Automated trading algorithms',
      'Portfolio management tools',
      'Risk assessment analytics',
      'Multi-factor authentication'
    ],
    contributions: [
      'Designed core trading logic and algorithms',
      'Built real-time data streaming with SignalR',
      'Implemented secure authentication system',
      'Created automated trading execution engine',
      'Led integration with external market data APIs'
    ],
    achievements: [
      'Handled 1M+ trades with zero downtime',
      'Achieved <50ms latency for trade execution',
      'Maintained 99.99% data accuracy'
    ],
    imageUrl: nairaImg,
    liveUrl: 'https://nairatrades.vercel.app',
    githubUrl: '#'
  }
];


export const skills: Skill[] = [
  { name: 'C#', level: 'Advanced', icon: '🔷' },
  { name: 'ASP.NET Core', level: 'Advanced', icon: '🌐' },
  { name: '.NET 6/8+', level: 'Advanced', icon: '⚡' },
  { name: 'Azure Functions', level: 'Advanced', icon: '☁️' },
  { name: 'MSSQL', level: 'Advanced', icon: '🗄️' },
  { name: 'Entity Framework', level: 'Advanced', icon: '🔗' },
  { name: 'Dapper', level: 'Advanced', icon: '⚡' },
  { name: 'REST APIs', level: 'Advanced', icon: '🔌' },
  { name: 'Microservices', level: 'Advanced', icon: '🏗️' },
  { name: 'Docker', level: 'Tools', icon: '🐳' },
  { name: 'Git', level: 'Tools', icon: '📝' },
  { name: 'GitHub Actions', level: 'Tools', icon: '🔄' },
  { name: 'Azure DevOps', level: 'Tools', icon: '🛠️' },
  { name: 'Postman', level: 'Tools', icon: '📡' },
  { name: 'Swagger', level: 'Tools', icon: '📋' },
  { name: 'React', level: 'Frontend', icon: '⚛️' },
  { name: 'JavaScript', level: 'Frontend', icon: '📜' },
  { name: 'TailwindCSS', level: 'Frontend', icon: '🎨' }
];

export const timeline: TimelineItem[] = [
  {
    year: '2024',
    title: 'Relocated to United Kingdom',
    description: 'Moved to the UK to pursue advanced career opportunities in enterprise software development',
    type: 'relocation'
  },
  {
    year: '2023',
    title: 'Senior Backend Engineer',
    company: 'Tech Innovations Ltd',
    description: 'Led development of mission-critical fintech applications, mentored junior developers, and implemented scalable cloud solutions',
    type: 'work'
  },
  {
    year: '2022',
    title: 'Azure Solutions Architect Certification',
    description: 'Achieved Microsoft Azure Solutions Architect Expert certification, specializing in cloud-native architectures',
    type: 'certification'
  },
  {
    year: '2021',
    title: 'Backend Software Engineer',
    company: 'Digital Solutions Group',
    description: 'Developed enterprise-grade .NET applications, integrated third-party APIs, and optimized database performance',
    type: 'work'
  },
  {
    year: '2019',
    title: 'B.Sc. Computer Science',
    company: 'University of Technology',
    description: 'Graduated with First Class Honours, specializing in Software Engineering and Database Systems',
    type: 'education'
  }
];

export const testimonials: Testimonial[] = [
  {
    name: 'Sarah Mitchell',
    role: 'CTO',
    company: 'FinTech Innovations',
    content: 'Joshua consistently delivered exceptional backend solutions. His expertise in .NET and Azure helped us scale our platform to handle millions of transactions.',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    name: 'Michael Chen',
    role: 'Lead Developer',
    company: 'Enterprise Solutions',
    content: 'Working with Joshua was a pleasure. His code quality is outstanding, and he has a great ability to translate complex requirements into elegant solutions.',
    avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    name: 'Emma Thompson',
    role: 'Product Manager',
    company: 'Digital Commerce Ltd',
    content: 'Joshua is a true professional who consistently delivers on time. His technical leadership and collaborative approach made our project a huge success.',
    avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=150'
  }
];
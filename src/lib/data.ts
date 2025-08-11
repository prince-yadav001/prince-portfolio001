import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

export const portfolioData = {
  name: 'Prince',
  title: 'Full Stack Developer',
  bio: 'A passionate Full Stack Developer with experience in building scalable web applications using modern technologies. I love solving complex problems and learning new skills. My expertise lies in React, Next.js, Node.js, and crafting beautiful user interfaces.',
  contact: {
    email: 'pb6620113@gmail.com',
    social: [
      {
        name: 'GitHub',
        url: 'https://github.com/prince-yadav001',
        icon: Github,
      },
      {
        name: 'LinkedIn',
        url: 'https://www.linkedin.com/in/prince-yadav-portfolio/',
        icon: Linkedin,
      },
      {
        name: 'Twitter',
        url: 'https://x.com/princebhai45',
        icon: Twitter
      }
    ],
  },
  githubRepoUrl: 'https://github.com/Princebhai713/portfolio.git',
  workHistory: [
    {
      company: 'Tech Solutions Inc.',
      role: 'Senior Full Stack Developer',
      period: 'Jan 2022 - Present',
      description: 'Led the development of a new client-facing dashboard, improving user engagement by 25%. Mentored junior developers and conducted code reviews to maintain high-quality standards.',
    },
    {
      company: 'Innovate Co.',
      role: 'Full Stack Developer',
      period: 'Jun 2020 - Dec 2021',
      description: 'Developed and maintained features for a large-scale e-commerce platform using React and Node.js. Collaborated with cross-functional teams to define and ship new features.',
    },
    {
      company: 'Web Wizards',
      role: 'Junior Web Developer',
      period: 'May 2019 - May 2020',
      description: 'Assisted in building responsive websites for various clients. Gained hands-on experience with HTML, CSS, JavaScript, and React.',
    },
  ],
  projects: [
    {
      title: 'E-commerce Platform',
      description: 'A full-featured e-commerce website with product listings, a shopping cart, and a secure checkout process. Built with Next.js, Stripe, and Tailwind CSS.',
      tags: ['Next.js', 'Stripe', 'Tailwind CSS', 'Prisma', 'fullstack', 'react'],
      categories: ['next.js', 'fullstack', 'react'],
      imageUrl: 'https://placehold.co/600x400.png',
      imageHint: 'online store',
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      title: 'Project Management Tool',
      description: 'A collaborative tool for teams to manage projects, tasks, and deadlines. Features real-time updates with WebSockets.',
      tags: ['React', 'Node.js', 'Express', 'Socket.IO', 'fullstack'],
      categories: ['react', 'fullstack'],
      imageUrl: 'https://placehold.co/600x400.png',
      imageHint: 'dashboard chart',
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      title: 'Personal Blog API',
      description: 'A personal blog platform with a Markdown-based editor and static site generation for optimal performance.',
      tags: ['Gatsby', 'GraphQL', 'Contentful', 'api'],
      categories: ['api'],
      imageUrl: 'https://placehold.co/600x400.png',
      imageHint: 'writing blog',
      liveUrl: '#',
      githubUrl: '#',
    },
  ],
  education: [
     {
      institution: 'University of Technology',
      degree: 'Bachelor of Science in Computer Science',
      period: '2015 - 2019',
    },
    {
      institution: 'Code Academy',
      degree: 'Full Stack Web Development Certification',
      period: '2019',
    }
  ],
  skills: [
    'JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js', 'Express', 
    'Python', 'Django', 'PostgreSQL', 'MongoDB', 'Docker', 'Git', 'Tailwind CSS', 'Figma'
  ],
  testimonials: [
    {
      id: '1',
      name: 'Jane Doe',
      position: 'CEO',
      company: 'Tech Solutions Inc.',
      content: 'Prince is a phenomenal developer. His attention to detail and dedication to quality are second to none. He was instrumental in the success of our new dashboard.',
      rating: 5,
      imageUrl: 'https://placehold.co/100x100.png?text=JD',
    },
    {
      id: '2',
      name: 'John Smith',
      position: 'Project Manager',
      company: 'Innovate Co.',
      content: 'Working with Prince was a pleasure. He is a strong communicator and team player who consistently delivers high-quality work on time.',
      rating: 5,
      imageUrl: '',
    },
    {
      id: '3',
      name: 'Alice Johnson',
      position: 'Lead Designer',
      company: 'Creative Minds',
      content: 'Prince has a fantastic eye for design and is able to translate complex requirements into beautiful, intuitive interfaces. I would highly recommend him.',
      rating: 4,
      imageUrl: 'https://placehold.co/100x100.png?text=AJ',
    },
  ]
};

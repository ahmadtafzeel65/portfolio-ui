import { FaCode,FaDesktop,FaMicrochip,FaMobile,FaReact,FaRProject,FaSchool } from "react-icons/fa";
import profileImg from '../assets/Capture.JPG'
import { FaProjectDiagram } from "react-icons/fa";

export const assets={
     profileImg,
}
export const navMenu= ['Home', 'Work','Skills','About','Contact']

export const skillsData=[
    {
        icon: FaMicrochip,
        title: 'Backend',
        technologies: ['Python','Postgres','Redis','Nextjs']
    },
    {
        icon: FaReact,
        title: 'Frontend',
        technologies: ['React','Html','CSS','Javascript',]
    },
    {
        icon: FaDesktop,
        title: 'Web',
        technologies: ['Nginx','Linux','Wsgi','Server']
    },
    {
        icon: FaCode,
        title: 'DevOps',
        technologies: ['Linux','Git','GitHub','Docker','CI/CD']
    },
    {
        icon: FaMobile,
        title: 'Mobile',
        technologies: ['React Nativ','Android','Flutter','Java',]
    },
]

export const projectData=[
    {
        title: 'Health Care',
        description:'A modern healthcare platform providing personalized medical services, virtual consultations, and health monitoring tools to improve patient care and wellness.',
        image:'./src/assets/health.avif',
        tech:['React','Tailwindcss'],
    },
    {
        title: 'Furnicraft',
        description:'FurniCraft is a modern furniture e-commerce platform offering customizable home and office furniture designed for comfort, style, and durability.',
        image:'./src/assets/furnitures.avif',
        tech:['React','Tailwindcss'],
    },
    {
        title: 'Collaboration',
        description:'A React-based collaboration project where multiple contributors worked together to design, develop, and deploy a fully responsive and feature-rich web application.',
        image:'./src/assets/shopping.avif',
        tech:['React','Tailwindcss'],
    },
    {
        title: 'Portfolio',
        description:'A modern personal portfolio showcasing my skills, projects, and passion for building impactful digital experiences using the latest web technologies.',
        image: './src/assets/portfolio.avif' ,
        tech:['React','Tailwindcss',],
    }
]

export const profileData=[
     {
        icon: FaCode,
        title: 'Language',
        technologies: ['React',' HTML', ' CSS',' JavaScript']
    },
     {
        icon: FaSchool,
        title: 'Education',
        technologies: ['B.Tech in Computer Science',]
    },
     {
        icon: FaProjectDiagram,
        title: 'Projects',
        technologies: ['Built more than 25+',]
    },
]
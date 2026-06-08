import { FaGithub, FaLinkedin, FaPhp } from "react-icons/fa";
import {
  RxGithubLogo,
  RxInstagramLogo,
  RxLinkedinLogo,
} from "react-icons/rx";

const GITHUB_PROFILE_URL = "https://github.com/sagargadige";
const LINKEDIN_PROFILE_URL = "https://www.linkedin.com/in/sagar-gadige/";

export const SKILL_DATA = [
  {
    skill_name: "HTML5",
    image: "html.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "CSS3",
    image: "css.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Bootstrap",
    image: "bootstrap.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "JavaScript",
    image: "js.png",
    width: 65,
    height: 65,
  },
  {
    skill_name: "React",
    image: "react.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Node.js",
    image: "node.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Express.js",
    image: "express.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "MongoDB",
    image: "mongodb.png",
    width: 40,
    height: 40,
  },
  {
    skill_name: "MySQL",
    image: "mysql.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Git & GitHub",
    image: "git.png",
    width: 70,
    height: 70,
  },
] as const;

export const SOCIALS = [
  {
    name: "GitHub",
    icon: RxGithubLogo,
    link: GITHUB_PROFILE_URL,
  },
  {
    name: "LinkedIn",
    icon: RxLinkedinLogo,
    link: LINKEDIN_PROFILE_URL,
  },
  {
    name: "Instagram",
    icon: RxInstagramLogo,
    link: "https://www.instagram.com/mr__sagar._.g/",
  },
] as const;

export const FRONTEND_SKILL = [
  {
    skill_name: "HTML5",
    image: "html.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "CSS3",
    image: "css.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Bootstrap",
    image: "bootstrap.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "JavaScript",
    image: "js.png",
    width: 65,
    height: 65,
  },
  {
    skill_name: "React",
    image: "react.png",
    width: 80,
    height: 80,
  },
] as const;

export const BACKEND_SKILL = [
  {
    skill_name: "Node.js",
    image: "node.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Express.js",
    image: "express.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "MongoDB",
    image: "mongodb.png",
    width: 40,
    height: 40,
  },
  {
    skill_name: "MySQL",
    image: "mysql.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "PHP",
    image: "php.png",
    width: 70,
    height: 70,
  },
] as const;

export const FULLSTACK_SKILL = [
  {
    skill_name: "Git & GitHub",
    image: "git.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "C / C++",
    image: "cpp.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Figma",
    image: "figma.png",
    width: 50,
    height: 50,
  },
] as const;

export const OTHER_SKILL = [
  {
    skill_name: "PHP Laravel",
    image: "laravel.png",
    width: 70,
    height: 70,
  },
] as const;

export const PROJECTS = [
  {
    title: "Netflix Clone – Responsive Movie Streaming UI",
    description:
      "Developed a responsive Netflix landing page using HTML, CSS, and Bootstrap. Designed modern UI layout with structured sections and media queries. Focused on pixel-perfect design and mobile compatibility.",
    image: "/projects/project-1.png",
    link: "https://sagar-streaming-ui.netlify.app",
  },
  {
    title: "React Blog Application",
    description:
      "Developed a responsive blog website using React.js with a modern and user-friendly interface. Implemented CRUD (Create, Read, Update, Delete) functionality for managing blog posts. Utilized React Components, Hooks, and State Management to build a dynamic and interactive application.",
    image: "/projects/project-2.png",
    link: "https://sagar-blog-react.netlify.app",
  },
  {
    title: "E-Commerce Website – Responsive Shopping Web App",
    description:
      "Built a fully responsive e-commerce web application using HTML, CSS, JavaScript, and Bootstrap. Features include product page design, interactive UI, and a mobile-friendly structured layout.",
    image: "/projects/project-3.png",
    link: "https://e-commerce-pr-theta.vercel.app",
  },
] as const;

export const FOOTER_DATA = [
  {
    title: "Community",
    data: [
      {
        name: "GitHub",
        icon: RxGithubLogo,
        link: GITHUB_PROFILE_URL,
      },
      {
        name: "LinkedIn",
        icon: RxLinkedinLogo,
        link: LINKEDIN_PROFILE_URL,
      },
    ],
  },
  {
    title: "Social Media",
    data: [
      {
        name: "LinkedIn",
        icon: RxLinkedinLogo,
        link: LINKEDIN_PROFILE_URL,
      },
      {
        name: "Instagram",
        icon: RxInstagramLogo,
        link: "https://www.instagram.com/mr__sagar._.g/",
      },
      {
        name: "GitHub",
        icon: RxGithubLogo,
        link: GITHUB_PROFILE_URL,
      },
    ],
  },
  {
    title: "About",
    data: [
      {
        name: "Contact Me",
        icon: null,
        link: "mailto:gadigesagar02@gmail.com",
      },
      {
        name: "Projects",
        icon: null,
        link: "#projects",
      },
      {
        name: "Skills",
        icon: null,
        link: "#skills",
      },
    ],
  },
] as const;

export const NAV_LINKS = [
  {
    title: "About me",
    link: "#about-me",
  },
  {
    title: "Skills",
    link: "#skills",
  },
  {
    title: "Projects",
    link: "#projects",
  },
] as const;

export const LINKS = {
  sourceCode: GITHUB_PROFILE_URL,
};

// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
//import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
//import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
//import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
//import gsapLogo from './assets/tech_logo/gsap.png';
//import materialuiLogo from './assets/tech_logo/materialui.png';
//import bootstrapLogo from './assets/tech_logo/bootstrap.png';
//import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
//import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
//import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
//import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
//import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
//import postgreLogo from './assets/tech_logo/postgre.png';
// import csharpLogo from './assets/tech_logo/csharp.png';

// Experience Section Logo's
// import webverseLogo from './assets/company_logo/webverse_logo.png';
// import agcLogo from './assets/company_logo/agc_logo.png';
// import newtonschoolLogo from './assets/company_logo/newtonschool_logo.png';

//Education Section Logo's
import chitkara from './assets/education/chitkara.png';
import fateh from './assets/education/fateh.png';
import xavier from './assets/education/xavier.jpg';


// Project Section Logo's
// import githubdetLogo from './assets/work_logo/github_det.png';
// import csprepLogo from './assets/work_logo/cs_prep.png';
// import movierecLogo from './assets/work_logo/movie_rec.png';
// import taskremLogo from './assets/work_logo/task_rem.png';
// import npmLogo from './assets/work_logo/npm.png';
// import webverLogo from './assets/work_logo/web_dig.png';
// import cmLogo from './assets/work_logo/cm.png';
// import imagesearchLogo from './assets/work_logo/image_search.png';
// import removebgLogo from './assets/work_logo/remove_bg.png';


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      //{ name: 'SASS', logo: sassLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      //{ name: 'Angular', logo: angularLogo },
      { name: 'Redux', logo: reduxLogo },
      //{ name: 'Next JS', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      //{ name: 'GSAP', logo: gsapLogo },
      //{ name: 'Material UI', logo: materialuiLogo },
      //{ name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      //{ name: 'Springboot', logo: springbootLogo },
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      //{ name: 'Firebase', logo: firebaseLogo },
      //{ name: 'PostgreSQL', logo: postgreLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      //{ name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      //{ name: 'C-Sharp', logo: csharpLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      //{ name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      //{ name: 'Compass', logo: mcLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
];

  // export const experiences = [
  //   {
  //     id: 0,
  //     // img: webverseLogo,
  //     role: "Fullstack Developer",
  //     company: "Webverse Digital",
  //     date: "April 2024 - Present",
  //     desc: "Developed dynamic and scalable web applications using the MERN stack, handling both frontend and backend development. Collaborated with cross-functional teams to build responsive UI, implement RESTful APIs, and optimize application performance in an agile environment.",
  //     skills: [
  //       "HTML",
  //       "CSS",
  //       "JavaScript",
  //       "React JS",
  //       "TypeScript",
  //       "Node JS",
  //       "Tailwind CSS",
  //       "MongoDb",
  //       "Redux",
  //       " Next Js",
  //     ],
  //   },
  // ];
  
  export const education = [
    {
      id: 1,
      img: chitkara,
      school: "Chitkara Univeristy, Rajpura",
      date: "July 2022 - June 2026",
      grade: "8.5",
      desc: "I completed my Bachelor's degree in Computer Science (B.E.) from Chitkara University, Rajpura. Throughout my studies, I was immersed in a variety of subjects that deepened my understanding of computing and technology. From exploring Data Structures and Algorithms to diving into Web Development and Database Management Systems, I gained practical insights into the world of software development. My time at Chitkara University allowed me to work on projects that applied theoretical concepts to real-world problems.",
      degree: "Bachelor of engineering - B.E (Computer Science)",
    },
    {
      id: 2,
      img: fateh,
      school: "Saint Fateh Senior Secondary School",
      date: "March 2022",
      grade: "A",
      desc: "I completed my class 12 education from Saint Fateh Senior Secondary School, Maur, under the CBSE board, where I studied Physics, Chemistry, and Mathematics (PCM).",
      degree: "CBSE(XII) - PCM",
    },
    {
      id: 3,
      img: xavier,
      school: "St. Xavier High School",
      date: "March 2020",
      grade: "A",
      desc: "I completed my class 10 education from St. Xavier High School, Rampura Phul, under the CBSE board, where I studied Science, Social Studies, Mathematics, English, Punjabi, Hindi.",
      degree: "CBSE(X)",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "Tripx- A Travel Tourism Webapp",
      description:
        "TripX is a comprehensive travel and tourism web application built using the MERN stack. It allows users to book travel packages, explore destinations, and view estimated prices. Additionally, TripX integrates a weather API to provide real-time weather information for travel destinations, enhancing the user experience..",
      // image: githubdetLogo,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "API","NodeJs"],
      github: "https://github.com/AnshArora07/Tripx-WebApp",
      webapp: "https://tripx-home.onrender.com/",
    },
    {
      id: 1,
      title: "Billdex - Billing & Inventory Managgement System",
      description:
        "Billdex is a Billing & Inventory Management System developed to simplify and automate business operations related to billing, stock management, product tracking, and inventory handling. The system is designed to improve efficiency, reduce manual errors, and provide a smooth experience for managing products, invoices, and inventory records..",
      // image: csprepLogo,
      tags: ["React JS", "Node.js", "MongoDB", "Express", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/AnshArora07/Billdex-Billing-Inventory-Management-System-2210991290-",
      webapp: "",
    },
    {
      id: 2,
      title: "Food Recipe Web App",
      description:
        "Your General Food Recipe Website in basic HTML, CSS, Js",
      // image: csprepLogo,
      tags: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/AnshArora07/Food_Recipe_WebApp",
      webapp: "https://ansharora07.github.io/Food_Recipe_WebApp/",
    },
  ];  
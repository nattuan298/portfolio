/* Portfolio content and section visibility settings. */

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation";
import educationLogo from "./assets/images/greenwich-logo.png";
import nabLogo from "./assets/images/nab-logo.png";
import vmoLogo from "./assets/images/vmo-logo.png";
import bankingProjectImage from "./assets/images/developerActivity.svg";
import gamefiProjectImage from "./assets/images/jsFramework.svg";
import ecommerceProjectImage from "./assets/images/programmer.svg";

const splashScreen = {
  enabled: true,
  animation: splashAnimation,
  duration: 2000
};

const illustration = {
  animated: true
};

const greeting = {
  username: "Tyler Nguyen",
  title: "Backend Engineer in Banking Technology",
  subTitle: emoji(
    "Backend Engineer with 5+ years of experience building and supporting enterprise applications in banking and financial services. I work with Java, Spring Boot, Node.js, microservices, and production support."
  ),
  resumeLink: "/Resume.pdf",
  displayGreeting: true
};

const socialMediaLinks = {
  github: "https://github.com/nattuan298",
  linkedin: "https://www.linkedin.com/in/natuan2908",
  gmail: "natuan.298@gmail.com",
  gitlab: "",
  facebook: "",
  medium: "",
  stackoverflow: "",
  display: true
};

const skillsSection = {
  title: "Technical Skills",
  subTitle: "Backend engineering, production support, and cloud delivery",
  skills: [
    emoji("⚡ Backend and architecture: Java, Spring Boot, Node.js, REST APIs, GraphQL, microservices, distributed systems"),
    emoji("⚡ Production support: incident troubleshooting, on-call support, log analysis, root-cause analysis, deployment verification"),
    emoji("⚡ Cloud and DevOps: AWS, CloudWatch, Splunk, Docker, Kubernetes, Terraform, Jenkins, Harness"),
    emoji("⚡ Data and messaging: PostgreSQL, MongoDB, SQL, Flyway, Apache Kafka, Redis"),
    emoji("⚡ Quality and security: unit, integration and E2E testing, SonarQube, Snyk, HashiCorp Vault, JWT")
  ],
  softwareSkills: [
    {skillName: "Java", fontAwesomeClassname: "fab fa-java"},
    {skillName: "Spring Boot", fontAwesomeClassname: "fas fa-leaf"},
    {skillName: "Node.js", fontAwesomeClassname: "fab fa-node-js"},
    {skillName: "AWS", fontAwesomeClassname: "fab fa-aws"},
    {skillName: "Docker", fontAwesomeClassname: "fab fa-docker"},
    {skillName: "Kafka", fontAwesomeClassname: "fas fa-stream"},
    {skillName: "Databases", fontAwesomeClassname: "fas fa-database"}
  ],
  display: true
};

const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "University of Greenwich Vietnam",
      logo: educationLogo,
      subHeader: "Bachelor of Computer Science",
      duration: "",
      desc: "Certifications: AWS Developer Associate and AWS Cloud Practitioner.",
      descBullets: [
        "AWS Certified Developer – Associate",
        "AWS Certified Cloud Practitioner"
      ]
    }
  ]
};

const techStack = {
  viewSkillBars: false,
  experience: [],
  displayCodersrank: false
};

const workExperiences = {
  display: true,
  experience: [
    {
      role: "Backend Developer",
      company: "NAB Vietnam",
      companylogo: nabLogo,
      date: "Aug 2022 – Present",
      desc: "Build and support microservices for commercial banking, partnering with Australian stakeholders and supporting production services.",
      descBullets: [
        "Automated the end-to-end lifecycle of commercial banking documents; document-generation improvements reduced preparation time by 90% and enabled same-day delivery instead of a 7–15 day cycle.",
        "Join weekly hypercare and on-call rotations, investigate production issues, monitor services with CloudWatch and Splunk, and participate in deployments and post-release checks.",
        "Troubleshoot REST APIs, Kafka integrations, and PostgreSQL data; perform root-cause analysis and coordinate fixes across service teams.",
        "Implemented Kafka choreography Saga workflows and unit and integration tests; onboarded a Miniapp and BFF microservice with Harness CI/CD, SonarQube, and Snyk.",
        "Work with Australian stakeholders in regular English-language meetings."
      ]
    },
    {
      role: "Backend Developer",
      company: "VMO Group",
      companylogo: vmoLogo,
      date: "Jan 2021 – Jun 2022",
      desc: "Worked across GameFi and e-commerce products, building backend services and load-testing APIs.",
      descBullets: [
        "Developed gameplay and buy/sell token and NFT marketplace modules for a free-to-play, play-to-earn metaverse game.",
        "Built B2C e-commerce modules for products, carts, payments, flash sales, and an admin dashboard; load-tested APIs to approximately 200 TPS.",
        "Technologies included Node.js, Socket.IO, MongoDB, Web3, Redis, and AWS."
      ]
    }
  ]
};

const openSource = {
  showGithubProfile: "false",
  display: false
};

const bigProjects = {
  title: "Selected Projects",
  subtitle: "Selected work from banking, GameFi, and e-commerce",
  projects: [
    {
      image: bankingProjectImage,
      projectName: "Commercial Banking Document Services",
      projectRole: "Backend Developer · Microservices · Kafka · PostgreSQL · AWS",
      projectDesc: "Built and supported microservices automating commercial banking document workflows. Improved document generation, reducing preparation time by 90% and shortening delivery from 7–15 days to the same day.",
      footerLink: []
    },
    {
      image: gamefiProjectImage,
      projectName: "GameFi Marketplace",
      projectRole: "Backend Developer · Node.js · Socket.IO · MongoDB · Web3 · Redis",
      projectDesc: "Developed gameplay and buy/sell token and NFT marketplace modules for a free-to-play, play-to-earn metaverse game.",
      footerLink: []
    },
    {
      image: ecommerceProjectImage,
      projectName: "B2C E-commerce Platform",
      projectRole: "Backend Developer · Node.js · MongoDB · Redis · AWS",
      projectDesc: "Built product, cart, payment, flash sale, and admin modules. Load-tested APIs to approximately 200 transactions per second.",
      footerLink: []
    }
  ],
  display: true
};

const achievementSection = {
  title: emoji("Achievements and Certifications"),
  subtitle: "",
  achievementsCards: [],
  display: false
};

const blogSection = {
  title: "Blogs",
  subtitle: "",
  displayMediumBlogs: "false",
  blogs: [],
  display: false
};

const talkSection = {
  title: "Talks",
  subtitle: "",
  talks: [],
  display: false
};

const podcastSection = {
  title: emoji("Podcast"),
  subtitle: "",
  podcast: [],
  display: false
};

const resumeSection = {
  title: "Resume",
  subtitle: "",
  display: false
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle: "Hanoi, Vietnam. For professional inquiries, reach me by email or LinkedIn.",
  number: "+84 987 402 464",
  email_address: "natuan.298@gmail.com"
};

const twitterDetails = {
  userName: "",
  display: false
};

const isHireable = false;

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};

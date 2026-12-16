// Everything the site says lives here. Edit this file to change the content.

/** A box in a project's diagram. The grid is 3 columns by 3 rows, counted from 0. */
export type DiagramNode = { label: string; col: number; row: number; key?: boolean };

export type Project = {
  title: string;
  summary: string;
  description: string;
  /** Optional, for work in progress. */
  status?: string;
  stack: string[];
  source?: string;
  live?: string;
  nodes: DiagramNode[];
  /** Pairs of positions in `nodes`: [from, to]. */
  edges: [number, number][];
};

export type Experience = { period: string; title: string; detail?: string };

const github = "https://github.com/shivamxaryan";

export const site = {
  name: "Shivam",
  fullName: "Shivam Aryan",
  headline: "Build what you wish existed.",
  intro:
    "I’m Shivam Aryan, a software engineer at EzeeTask in India. I write backends in Java and Spring Boot, and apps in React and React Native.",
  description:
    "Shivam Aryan is a software engineer in India who builds backends in Java and Spring Boot, and apps in React and React Native.",
  github,
  linkedin: "https://www.linkedin.com/in/shivamaryan21/",
  /** Leave empty to point people to LinkedIn instead. */
  email: "",
};

export const projects: Project[] = [
  {
    title: "Be-Fit",
    summary: "A calorie tracker that understands Indian food",
    description:
      "Many trackers miss home-cooked meals like a thali. Here a meal item can point to a listed food or to one you made up, so both count the same way.",
    status: "In progress. Sign-up, login and the data model are in place; meal logging is next.",
    stack: ["Java", "Spring Boot", "Spring Security", "JWT", "PostgreSQL"],
    source: `${github}/befit-backend`,
    nodes: [
      { label: "Listed food", col: 0, row: 0 },
      { label: "Your own food", col: 0, row: 2 },
      { label: "Meal item", col: 1, row: 1, key: true },
      { label: "Meal", col: 2, row: 0 },
      { label: "User", col: 2, row: 2 },
    ],
    edges: [[0, 2], [1, 2], [2, 3], [3, 4]],
  },
  {
    title: "Easy Fold",
    summary: "Laundry services, from booking to delivery",
    description:
      "Sellers list washing and ironing at their own price. An order ties together the buyer, the seller, the service and the delivery address.",
    status: "In progress. Registration works; the catalogue and orders are modelled.",
    stack: ["Java 21", "Spring Boot", "Spring Data JPA", "PostgreSQL"],
    source: `${github}/Easy-Fold-Service`,
    nodes: [
      { label: "Buyer", col: 0, row: 0 },
      { label: "Seller", col: 0, row: 2 },
      { label: "Service", col: 1, row: 2 },
      { label: "Order", col: 2, row: 1, key: true },
      { label: "Address", col: 2, row: 2 },
    ],
    edges: [[0, 3], [1, 2], [2, 3], [3, 4]],
  },
  {
    title: "Fuel Station",
    summary: "Find an EV charger within 5 km",
    description:
      "The app takes your location, or a place you search for, and maps up to 15 charging stations around it. Save favourites, or open directions in your phone’s own maps app.",
    stack: ["React Native", "Expo", "Google Places API", "Firebase", "Clerk"],
    source: `${github}/Fuel-Station`,
    nodes: [
      { label: "Location", col: 0, row: 0 },
      { label: "Search", col: 0, row: 2 },
      { label: "App", col: 1, row: 1, key: true },
      { label: "Places API", col: 2, row: 0 },
      { label: "Favourites", col: 2, row: 2 },
    ],
    edges: [[0, 2], [1, 2], [2, 3], [2, 4]],
  },
  {
    title: "SocioVerse",
    summary: "A small social network, built on the MERN stack",
    description:
      "Profiles, friends, likes and posts with pictures. Passwords are hashed, and creating a post requires a signed token.",
    stack: ["React", "Redux Toolkit", "Node.js", "Express", "MongoDB"],
    source: `${github}/SocioVerse`,
    nodes: [
      { label: "React app", col: 0, row: 1 },
      { label: "Express API", col: 1, row: 1, key: true },
      { label: "MongoDB", col: 2, row: 0 },
      { label: "Pictures", col: 2, row: 2 },
    ],
    edges: [[0, 1], [1, 2], [1, 3]],
  },
];

export const smallerBuilds = [
  { title: "FoodPort", detail: "a food delivery front end", url: "https://foodportt.netlify.app/" },
  {
    title: "VisualHunt",
    detail: "an image search on the Unsplash API",
    url: "https://taupe-kangaroo-ee59d5.netlify.app/",
  },
];

/**
 * Newest first. The section and its nav link stay hidden while this is empty.
 * Example: { period: "2024 to now", title: "Role, Company", detail: "What you shipped." }
 */
export const experience: Experience[] = [
  {
    period: "Apr 2026 to now",
    title: "Software Engineer, EzeeTask",
    detail: "Working across the front end and back end, on both the website and the mobile app.",
  },
  {
    period: "Sep 2024 to Mar 2026",
    title: "Associate Software Engineer, Bitxia Tech",
    detail:
      "Developed a real-time bidding app: Spring Boot microservices pass events through Kafka, and WebSockets push live auction updates to a React front end. Also built an access management platform on Keycloak, giving several apps single sign-on, roles and user management.",
  },
  {
    period: "Mar 2024 to Aug 2024",
    title: "Software Engineer Intern, Bitxia Tech",
    detail:
      "Worked on a marketplace where farmers sell produce, retail and wholesale, and a companion app for brokers and bulk buyers. Built the catalogue, cart, orders and payment flow in React, with Spring Boot APIs, PostgreSQL and a Redis cache for product listings.",
  },
  {
    period: "Sep 2023 to Dec 2023",
    title: "Teaching Assistant, Coding Ninjas",
    detail: "Helped more than 100 students learn full-stack development, through doubt sessions and assignment reviews.",
  },
];

export const education: Experience[] = [
  {
    period: "Aug 2020 to Jun 2024",
    title: "B.Tech in Computer Science and Engineering",
    detail: "Lovely Professional University, Punjab",
  },
];

export const tools = [
  { group: "Languages", items: ["Java", "JavaScript", "TypeScript", "SQL"] },
  { group: "Backend", items: ["Spring Boot", "Spring Security", "Keycloak", "WebSockets", "Node.js", "Express"] },
  { group: "Apps", items: ["React", "React Native", "Expo", "Redux Toolkit", "Tailwind CSS"] },
  { group: "Data", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Kafka", "Firebase"] },
];

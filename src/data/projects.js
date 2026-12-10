// ============================================================
// FILE:     src/data/projects.js
// PURPOSE:  Your projects. To add one, copy an object and edit it.
//           Leave  live: ""  until the project is deployed — the button
//           then shows as "coming soon".
// ============================================================

export const projects = [
  {
    number: "01",
    title: "BOOMI Developer Portfolio",
    type: "Personal Portfolio Website",
    status: "Upgrading",
    description:
      "A personal portfolio showcasing my education, skills, certificates, projects and learning journey. It is the main project of my Full-Stack MERN learning path and grows as I learn.",
    details: [
      "Rebuilt with React components, props, state and hooks",
      "Responsive layout with a mobile menu",
      "Certificate gallery, contact form and music player",
    ],
    tech: ["React", "Vite", "HTML", "CSS", "JavaScript"],
    image: "/assets/images/project-portfolio.jpg",
    github: "https://github.com/Boomish08/boomi-portfolio",
    live: "https://boomi-portfolio-git-main-boomi6.vercel.app/",
  },
  {
    number: "02",
    title: "Event Booking & Payment Tracker",
    type: "Business App Development · Target: Jan 15",
    status: "In Progress",
    description:
      "Problem: Event service providers lose track of advances received and balances due. Solution: An application to track bookings with advance paid and balance due dates, helping users act on pending payments more efficiently.",
    details: [
      "Domain: Business — solves advance & balance tracking for event service providers",
      "Core features: Booking entry, advance record, balance due date & event calendar",
      "Outcome: Helps users act on pending balances and schedules more efficiently",
    ],
    tech: ["App Development", "MERN Stack", "Event Calendar", "Payment Tracking"],
    image: "",
    github: "",
    live: "",
  },
];

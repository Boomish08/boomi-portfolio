// ============================================================
// FILE:     src/data/certificates.js
// PURPOSE:  All ten certificates as an array of objects.
//
// ADDING A CERTIFICATE IMAGE:
//   1. Save the picture in  public/assets/certificates/
//   2. Name it exactly like the id below, e.g.  mern-stack.jpg
//   The "image" path is already filled in. If the file does not exist yet,
//   the card & pop-up show a clean fallback instead.
// ============================================================

const folder = "/assets/certificates/";

export const certificateCategories = [
  "All",
  "Full-Stack & Web",
  "AI & Data",
  "UI/UX Design",
];

export const certificates = [
  {
    id: "ai-ml",
    title: "Certificate Program in AI & ML",
    issuer: "FutureSkills Prime (MeitY–NASSCOM)",
    category: "AI & Data",
    achievement: "Gold",
    score: "98%",
    nsqfLevel: "Level 6",
    credentialId: "FSP/2026/12/10567090",
    date: "09 December 2026",
    image: folder + "ai-ml.jpg",
  },
  {
    id: "maiyyam-mern-traineeship",
    title: "Full-Stack (MERN) App/Web Development",
    issuer: "Maiyyam",
    category: "Full-Stack & Web",
    program: "Certificate of Traineeship",
    credentialId: "MYMFSM4405",
    date: "09 December 2026",
    image: folder + "maiyyam-mern-traineeship.jpg",
  },
  {
    id: "mern-stack",
    title: "Certificate Program in MERN Stack",
    issuer: "FutureSkills Prime (MeitY–NASSCOM)",
    category: "Full-Stack & Web",
    achievement: "Gold",
    score: "91%",
    date: "01 September 2026",
    image: folder + "mern-stack.jpg",
  },
  {
    id: "react-js",
    title: "Certificate Program in React JS",
    issuer: "FutureSkills Prime (MeitY–NASSCOM)",
    category: "Full-Stack & Web",
    achievement: "Gold",
    score: "86%",
    date: "01 September 2026",
    image: folder + "react-js.jpg",
  },
  {
    id: "oracle-oci-ai",
    title: "Oracle Certified Foundations Associate: OCI 2025 AI Foundations Associate",
    issuer: "Oracle University",
    category: "AI & Data",
    date: "18 February 2026",
    validUntil: "18 February 2028",
    image: folder + "oracle-oci-ai.jpg",
  },
  {
    id: "oracle-ai-database",
    title: "Oracle AI Database Certified Foundations Associate",
    issuer: "Oracle University",
    category: "AI & Data",
    date: "01 September 2026",
    image: folder + "oracle-ai-database.jpg",
  },
  {
    id: "front-end-development",
    title: "Front End Development",
    issuer: "Tamil Nadu Skill Development Corporation",
    category: "Full-Stack & Web",
    program: "Naan Mudhalvan Scheme",
    conductedBy: "Oracle",
    date: "27 June 2026",
    image: folder + "front-end-development.jpg",
  },
  {
    id: "yuva-ai",
    title: "YUVA AI For All",
    issuer: "TCS iON",
    category: "AI & Data",
    offeredBy: "IndiaAI",
    date: "23 June 2026",
    image: folder + "yuva-ai.jpg",
  },
  {
    id: "fullstack-masterclass",
    title: "30 Days MasterClass in Full Stack Development",
    issuer: "NoviTech R&D Private Limited",
    category: "Full-Stack & Web",
    duration: "18 August – 25 September 2026",
    image: folder + "fullstack-masterclass.jpg",
  },
  {
    id: "uiux-masterclass",
    title: "30 Days MasterClass in UI/UX Design",
    issuer: "NoviTech R&D Private Limited",
    category: "UI/UX Design",
    duration: "05 August – 11 September 2026",
    image: folder + "uiux-masterclass.jpg",
  },
];

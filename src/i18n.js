import { createContext, useContext } from "react";
import * as en from "./data";
import * as th from "./data.th";

export const CONTENT = { en, th };

export const STRINGS = {
  en: {
    nav: {
      about: "Summary",
      work: "Project",
      ai: "AI at work",
      experience: "Experience",
      tech: "Tech",
      contact: "Contact",
    },
    downloadCv: "Download CV",
    caseStudies: "Case studies",
    chips: "Requirements · ERD & SQL · API contracts · Integration design · UAT",
    titles: {
      about: "Professional summary",
      work: "Project",
      systems: "Systems",
      research: "Research & writing",
      ai: "How I use AI",
      experience: "Experience",
      skills: "Skills",
      education: "Education",
      certification: "Certification",
      tech: "Tech track",
      contact: "Contact",
    },
    caseFile: "Case file",
    caseStudy: "Case Study",
    repo: "Repo",
    demo: "Demo",
    workNote:
      "Client names and documents stay private. What is shown here is the type of work and the part of it I did.",
    contactCopy:
      "Open to business analyst and system analyst roles, and to occasional research or documentation work. Email or phone reaches me fastest.",
    skillsIntro:
      "Each group below comes from named work on this page. Analysis, modelling and specification come from RAG-Diary, Shared Album and HugPaw. Research, statistics and editing come from paid client work since 2023. Programming languages, frameworks and databases come from the Generation Thailand bootcamp and the solo builds linked above.",
    terminal: "Terminal view",
    built: "Built with Vite + React + Tailwind",
    cvPdf: "CV (PDF)",
    langSwitch: "ไทย",
    langHref: "/th",
    chooser: {
      title: "Where would you like to go?",
      introBoth:
        "Two ways in. Reading the project first is the better route: it explains what the app does, how it is built and where its limits are.",
      introOne:
        "The project page is the way in: it explains what the app does, how it is built and where its limits are.",
      recommended: "Recommended first",
      read: "Read the project",
      readBlurb:
        "Six rooms, a 70-second film, the measured security table and the limits. The demo credentials sit on that page.",
      openPage: "Open the project page",
      straight: "Or go straight in",
      openApp: "Open the app",
      appBlurb:
        "Sign in or create an account. The shared demo account is listed on the project page.",
      open: "Open",
    },
  },
  th: {
    nav: {
      about: "สรุป",
      work: "โปรเจกต์",
      ai: "การใช้ AI",
      experience: "ประสบการณ์",
      tech: "เทคโนโลยี",
      contact: "ติดต่อ",
    },
    downloadCv: "ดาวน์โหลด CV",
    caseStudies: "ดูผลงาน",
    chips: "ความต้องการ · ERD และ SQL · สัญญา API · ออกแบบ integration · UAT",
    titles: {
      about: "สรุปโปรไฟล์",
      work: "โปรเจกต์",
      systems: "ระบบ",
      research: "งานวิจัยและการเขียน",
      ai: "วิธีใช้ AI",
      experience: "ประสบการณ์",
      skills: "ทักษะ",
      education: "การศึกษา",
      certification: "ใบรับรอง",
      tech: "เส้นทางสายเทค",
      contact: "ติดต่อ",
    },
    caseFile: "รายละเอียดโปรเจกต์",
    caseStudy: "กรณีศึกษา",
    repo: "โค้ด",
    demo: "เดโม",
    workNote: "ไม่เปิดเผยชื่อลูกค้าและตัวเอกสาร สิ่งที่แสดงคือประเภทงานและส่วนที่ทำ",
    contactCopy:
      "เปิดรับตำแหน่งนักวิเคราะห์ธุรกิจและนักวิเคราะห์ระบบ และรับงานวิจัยหรืองานเอกสารเป็นครั้งคราว ติดต่อกลับได้เร็วที่สุดทางอีเมลหรือโทรศัพท์",
    skillsIntro:
      "แต่ละกลุ่มด้านล่างมาจากงานที่ระบุไว้ในหน้านี้ กลุ่มการวิเคราะห์ การสร้างแบบจำลอง และข้อกำหนดมาจาก RAG-Diary, Shared Album และ HugPaw ส่วนงานวิจัย สถิติ และการเขียนมาจากงานลูกค้าที่ได้รับค่าตอบแทนตั้งแต่ปี 2566 ส่วนภาษาโปรแกรม เฟรมเวิร์ก และฐานข้อมูลมาจาก bootcamp ของ Generation Thailand และงานสร้างระบบคนเดียวที่เชื่อมไว้ด้านบน",
    terminal: "มุมมอง terminal",
    built: "สร้างด้วย Vite + React + Tailwind",
    cvPdf: "CV (PDF)",
    langSwitch: "EN",
    langHref: "/",
    chooser: {
      title: "จะไปที่ไหนต่อ",
      introBoth:
        "มีสองทางเข้า อ่านหน้าโปรเจกต์ก่อนเป็นทางที่ควรเลือก เพราะอธิบายว่าแอปทำอะไร สร้างอย่างไร และมีข้อจำกัดตรงไหน",
      introOne:
        "เข้าได้ทางหน้าโปรเจกต์ ซึ่งอธิบายว่าแอปทำอะไร สร้างอย่างไร และมีข้อจำกัดตรงไหน",
      recommended: "แนะนำให้อ่านก่อน",
      read: "อ่านหน้าโปรเจกต์",
      readBlurb:
        "หกห้อง พร้อมฟิล์ม 70 วินาที ตารางความปลอดภัยที่วัดจริง และข้อจำกัด บัญชีเดโมอยู่ในหน้านั้น",
      openPage: "เปิดหน้าโปรเจกต์",
      straight: "หรือเข้าแอปเลย",
      openApp: "เปิดแอป",
      appBlurb: "เข้าสู่ระบบหรือสร้างบัญชี บัญชีเดโมที่ใช้ร่วมกันอยู่ในหน้าโปรเจกต์",
      open: "เปิด",
    },
  },
};

export const LangContext = createContext({
  lang: "en",
  c: CONTENT.en,
  s: STRINGS.en,
});

export const useLang = () => useContext(LangContext);

export const profile = {
  name: "อรณัฐ สุพันธมาตย์ (Dao)",
  nickname: "Dao",
  role: "นักวิเคราะห์ธุรกิจ / นักวิเคราะห์ระบบ",
  location: "กรุงเทพมหานคร",
  photo: "dao.png",
  greetingContainer:
    "รับโจทย์ธุรกิจมาแปลงเป็นระบบที่ทีมพัฒนาใช้สร้างและทดสอบได้จริง ตัวอย่างล่าสุดคือชุดเอกสารวิเคราะห์ 25 ฉบับของ RAG-Diary และแบบจำลองข้อมูล 14 ตารางที่แปลงจาก MongoDB มาเป็น SQL",
  thaiSummary:
    "ตำแหน่ง Business Analyst / System Analyst มีพื้นฐานงานให้คำปรึกษาด้านงานวิจัยและเอกสาร ตรวจแหล่งอ้างอิง วิเคราะห์สถิติด้วย SPSS และ PSPP และจัดรูปแบบงานตามแม่แบบ ผลงานเด่นคือชุดเอกสาร 25 ฉบับของ RAG-Diary และแบบจำลอง relational 14 ตารางของ HugPaw ถนัด BRD/SRS, Use Case, Traceability Matrix, ERD, SQL, API Contract และ UAT",
  about:
    "ตำแหน่ง Business Analyst / System Analyst มีพื้นฐานงานให้คำปรึกษาด้านงานวิจัยและเอกสารตั้งแต่ปี 2566 รับงานมากกว่า 10 โปรเจกต์ โดยช่วยตรวจและค้นแหล่งอ้างอิง วิเคราะห์สถิติด้วย SPSS และ PSPP และจัดรูปแบบผลงานตามแม่แบบของมหาวิทยาลัยและวารสาร ลักษณะงานเป็นงานให้คำปรึกษา คือบอกลูกค้าว่าเอกสารยังขาดอะไร หลักฐานรองรับอะไรได้ และต้องแก้อะไรก่อนส่ง สนใจสมัครตำแหน่ง Business Analyst และ System Analyst เพราะงานให้คำปรึกษาลักษณะนี้คือส่วนที่อยากทำเต็มเวลา การอ่านโจทย์ หาจุดที่ยังขาด แล้วแปลงเป็นความต้องการ แบบจำลองข้อมูล และ interface คือเนื้องานที่ต้องการ\n\n" +
    "ทักษะหลัก ได้แก่ Requirements Elicitation, BRD/SRS, Functional และ Non-functional Requirements, Use Case, User Story พร้อม Acceptance Criteria, Business Rules, Traceability Matrix, Process และ Data Modelling (ERD), API Contract (OpenAPI, Postman), Integration Design (REST, webhook, idempotency), SQL (MySQL 8), การวางแผน UAT และการจัดการ Change Request\n\n" +
    "ส่งมอบชุดเอกสาร BA/SA ของ RAG-Diary 25 ฉบับ ครอบคลุม Functional Requirement 18 ข้อ, Non-functional Requirement 8 ข้อ, API 22 endpoints และ Test Case 27 กรณี โดยทุกความต้องการโยงถึงกรณีทดสอบ ถอดแบบจำลอง MongoDB เป็น ERD ตามสภาพจริงและออกแบบตาราง MySQL 14 ตารางที่เก็บ Snapshot ราคา เขียนคำสั่ง SQL 10 ชุดและตรวจการใช้ index ด้วย EXPLAIN รวมถึงพบบกพร่อง 6 ข้อจากการรีวิวโค้ด\n\n" +
    "ประสานทีมเอกสารขนาดเล็กตั้งแต่โครงร่างจนถึงการอนุมัติ ด้วย version control และการลงนามจากผู้มีส่วนได้ส่วนเสีย ทำงานได้ทั้งภาษาไทยและอังกฤษ พร้อมเดินทางไปไซต์ลูกค้า เครื่องมือที่ใช้ ได้แก่ draw.io, Postman, Figma, Git, Jira (พื้นฐาน), Excel, SPSS, Python, JavaScript/TypeScript และงาน AI/LLM (RAG, agents)",
  contacts: {
    email: "oranut43839@gmail.com",
    phone: "090-296-3274",
    phoneHref: "tel:+66902963274",
    cv: "/cv/Oranut_Suphantamat_CV.pdf",
    github: "https://github.com/Zynin43839",
    linkedin: "https://www.linkedin.com/in/oranut-suphantamat-02225635b/",
  },
};

export const skills = [
  {
    group: "งานวิจัยและการเขียน",
    items: [
      "ตรวจสอบแหล่งอ้างอิง",
      "ทบทวนวรรณกรรม",
      "เขียนเชิงวิชาการ",
      "บรรณาธิการและพิสูจน์อักษร",
      "สถิติ (SPSS, PSPP, Python)",
      "จัดการรายการอ้างอิง (EndNote)",
      "แปลไทย-อังกฤษ",
      "จัดรูปแบบตามแม่แบบ",
    ],
  },
  {
    group: "การวิเคราะห์",
    items: [
      "เก็บความต้องการ",
      "Use case และ user story",
      "เกณฑ์ยอมรับแบบ Given/When/Then",
      "กฎธุรกิจ",
      "Traceability matrix",
      "ทะเบียนความเสี่ยง",
    ],
  },
  {
    group: "การสร้างแบบจำลอง",
    items: ["C4 model", "DFD สองระดับ", "ERD และ RLS", "Sequence diagram", "Swimlane"],
  },
  {
    group: "ข้อกำหนด",
    items: [
      "สัญญา API (OpenAPI)",
      "ออกแบบ integration (webhook, idempotency)",
      "บันทึกการตัดสินใจสถาปัตยกรรม",
      "ข้อกำหนดเชิงหน้าที่และคุณภาพ",
      "Forward engineering (แบบจำลองสู่ DDL)",
    ],
  },
  {
    group: "คุณภาพและการส่งมอบ",
    items: [
      "วางแผนทดสอบ",
      "สถานการณ์ UAT",
      "บันทึกคำขอเปลี่ยนแปลง",
      "เกณฑ์ยอมรับ",
      "แผนส่งมอบ",
      "ชุดตรวจอัตโนมัติ (Playwright, Vitest)",
    ],
  },
  { group: "ภาษา", items: ["JavaScript", "TypeScript", "SQL (MySQL 8)", "HTML & CSS"] },
  {
    group: "เฟรมเวิร์กและรันไทม์",
    items: ["React", "Node.js", "Express", "Next.js", "Elysia on Node", "Vite", "Tailwind CSS"],
  },
  { group: "ฐานข้อมูล", items: ["PostgreSQL", "Supabase (RLS, pgvector)", "MongoDB (Mongoose)"] },
  { group: "เครื่องมือ", items: ["Git & GitHub", "Postman", "Figma", "draw.io"] },
];

export const projects = [
  {
    name: "RAG-Diary: ไดอารี่ AI ที่ค้นด้วยความหมาย",
    period: "ต.ค. 2569",
    description:
      "ไดอารี่ที่ค้นบันทึกด้วยความหมายของเนื้อหา และตอบคำถามจากบันทึกของตัวเอง เริ่มจากเขียนชุดเอกสารวิเคราะห์และออกแบบ 25 ฉบับ ครอบคลุมความต้องการ สถาปัตยกรรม สัญญา API ข้อกำหนดคุณภาพ และแผนทดสอบ จากนั้นสร้างระบบคนเดียวด้วย Next.js, Elysia บน Node, Supabase ที่ใช้ pgvector และ Google Gemini",
    tech: [
      "Next.js",
      "Elysia on Node",
      "TypeScript",
      "Supabase Postgres",
      "pgvector",
      "Google Gemini",
    ],
    highlights: [
      "ความต้องการเชิงหน้าที่ 18 ข้อ และข้อกำหนดคุณภาพ 8 ข้อที่ระบุตัวเลขได้ ทุกข้อโยงถึงกรณีทดสอบ ไม่มีเอกสารใดหลุดจากเมทริกซ์",
      "ทุกครั้งที่เรียกผู้ให้บริการ AI ภายนอก ระบบตรวจความยินยอมก่อน และผู้ใช้เพิกถอนได้ในหน้าตั้งค่า มี export และลบข้อมูลทั้งหมดรองรับหน้าที่ตาม PDPA",
      "แยกข้อมูลผู้ใช้ที่ระดับฐานข้อมูลด้วย RLS 4 นโยบายที่ผูกกับ auth.uid() และผ่านการตรวจ 13 จาก 13 ข้อ",
      "ชุดตรวจคุณภาพ 259 รายการและ browser test 138 รายการตรวจก่อนทุก deploy ควบคู่กับการทดสอบอัตโนมัติ 97 รายการ แยกเป็น server 78 และ frontend 19",
    ],
    links: {
      repo: "https://github.com/Zynin43839/rag-diary",
      caseStudy: "https://oranut-blueprint.vercel.app/",
      app: "https://rag-diary-app.vercel.app",
    },
    caseFile: [
      ["ปัญหา", "บันทึกกระจัดกระจายอยู่หลายแอป และการค้นด้วยคำตรงตัวพลาดเมื่อจำคำเดิมไม่ได้"],
      ["บทบาท", "รับผิดชอบความต้องการ แบบจำลอง สัญญา API แผนทดสอบ และการสร้างระบบคนเดียว"],
      [
        "หลักฐาน",
        "เอกสาร 25 ฉบับ, FR ที่ส่งมอบ 18 ข้อ, endpoint 22 จุด, กรณีทดสอบ 27 กรณี, ชุดตรวจ 259 รายการ",
      ],
      [
        "ข้อจำกัด",
        "ยังไม่ได้ทำ UAT กับผู้ใช้ภายนอก และเดโมสาธารณะส่งเฉพาะข้อความตัวอย่างไปยังผู้ให้บริการ AI",
      ],
    ],
  },
  {
    name: "OCR ผลเลือกตั้งไทย",
    period: "มี.ค. 2569",
    description:
      "โปรเจกต์ Super AI mini-hackathon ที่แปลงภาพใบรายงานผลเลือกตั้งเป็น CSV ความแม่นวัดเทียบกับคำตอบที่ตรวจด้วยมือ",
    tech: ["Python", "Vision model", "Pandas"],
    highlights: [
      "ตรง 197 จาก 197 แถว (100%) ในเอกสาร 5 ฉบับที่ตรวจด้วยมือ",
      "จับคู่คะแนนกับแถวในแม่แบบด้วยชื่อพรรค ไม่ใช่ลำดับแถว เวอร์ชันแรกได้ 5.6% ในเอกสารหนึ่งฉบับ",
      "ทำเครื่องหมายค่าที่ผิดปกติแทนการเขียนทับเงียบ ๆ",
    ],
    links: {
      repo: "https://github.com/Zynin43839/SuperAI_MiniHackatron2",
    },
    caseFile: [
      [
        "ปัญหา",
        "ใบผลเลือกตั้งที่ถ่ายมา พับและเบลอ ถ้าแถวเลื่อนไปหนึ่งแถว คะแนนทุกพรรคจะไปอยู่ผิดที่",
      ],
      ["บทบาท", "รับผิดชอบไปป์ไลน์ ทำความสะอาดข้อมูล การวัดผล และแก้บั๊ก คนเดียว"],
      [
        "หลักฐาน",
        "ตรง 197/197 ในเอกสาร 5 ฉบับ และบันทึกบั๊กเรื่องลำดับแถวไว้พร้อมตัวเลข 5.6% ก่อนแก้และ 100% หลังแก้",
      ],
      ["ข้อจำกัด", "ห้าเอกสารเป็นตัวอย่างเล็ก การเลือกตั้งจริงต้องใช้ชุดที่ติดป้ายกำกับมากกว่านี้"],
    ],
  },
  {
    name: "HugPaw: ร้านค้าออนไลน์อุปกรณ์สัตว์เลี้ยง",
    period: "ส.ค. 2568",
    description:
      "ร้านขายปลอกคอ ป้อนอาหาร และจ่ายน้ำที่ปรับแต่งได้ ทำงานร่วมทีมที่ Generation Thailand โดยรับผิดชอบเอกสาร BRD/SRS ของการสมัครสมาชิกและคำสั่งซื้อ เอกสารชุดนี้มีความต้องการธุรกิจ 7 ข้อ ความต้องการเชิงหน้าที่ 25 ข้อ ข้อกำหนดคุณภาพ 8 ข้อ วงจรสถานะออเดอร์ 8 สถานะ และ traceability matrix นอกจากเอกสารแล้วยังออกแบบโครงสร้างข้อมูลผู้ใช้ และพัฒนา session authentication, route guard และสิทธิ์ตามบทบาท",
    tech: ["React", "Node.js/Express", "MongoDB", "ออกแบบ MySQL 8", "Tailwind CSS"],
    highlights: [
      "ถอดแบบจำลอง Mongoose เป็น ERD ตามสภาพจริง และออกแบบ relational 14 ตารางที่เก็บ snapshot ราคาและยอดที่ฐานข้อมูลคำนวณเอง",
      "คำสั่ง SQL 10 ชุดบน MySQL 8 พร้อม EXPLAIN 6 แผนที่ยืนยันว่าแต่ละ query ใช้ index ตัวไหน",
      "บันทึกข้อบกพร่อง 6 ข้อจากการรีวิวโค้ด รวมถึง endpoint รีเซ็ตรหัสผ่าน 2 จุดที่เรียกโมดูลที่ไม่ได้ import",
      "session ใช้ JWT ใน httpOnly cookie และรหัสผ่านผ่าน bcrypt ไม่มี token เก็บใน localStorage",
    ],
    links: {
      demo: "https://hug-paw-ecommerce.vercel.app/",
      repo: "https://github.com/Izenberk/HugPaw-Ecommerce-Frontend",
    },
    caseFile: [
      ["ปัญหา", "ร้านค้าต้องมีบัญชีผู้ใช้ บทบาท และตะกร้า โดยไม่ให้ข้อมูลของคนหนึ่งรั่วไปถึงอีกคน"],
      ["บทบาท", "โครงสร้างข้อมูลผู้ใช้ session authentication route guard และสิทธิ์ตามบทบาท"],
      ["หลักฐาน", "เดโมที่ deploy แล้วและ repository ที่ใช้ร่วมกับทีม"],
      ["ข้อจำกัด", "เป็นงานกลุ่ม ส่วนที่ไม่ได้สร้างเองจะไม่อธิบายว่าเป็นผลงานของตัวเอง"],
    ],
  },
];

export const techTrack = [
  {
    name: "Super AI mini-hackathon 3 ครั้ง",
    org: "มี.ค. 2569",
    items: [
      "วิเคราะห์ข้อมูลเปิดกรุงเทพฯ ด้านที่อยู่อาศัย ภาษี และไฟฟ้า ปี 2562-2568",
      "OCR ผลเลือกตั้ง ตรง 197/197 แถว (100%) ในเอกสาร 5 ฉบับที่ตรวจด้วยมือ",
      "ถามตอบจากฐานความรู้ร้านค้า โดยตอบจากเอกสารสินค้า นโยบาย และข้อมูลร้าน",
    ],
  },
  {
    name: "depa × OpenIQ, Digital Intelligence Bootcamp",
    org: "ม.ค. 2569",
    items: ["Google Cloud, Big Data และ GenAI"],
  },
  {
    name: "Generation Thailand, Junior Software Developer Bootcamp (JSD10)",
    org: "ก.ค.-ก.ย. 2568",
    items: [
      "HTML, CSS, JavaScript, React, Node และ MongoDB",
      "โปรเจกต์กลุ่ม HugPaw e-commerce ที่ deploy จริง",
    ],
  },
  {
    name: "MongoDB University",
    org: "2568",
    items: ["จาก relational model สู่ document model"],
  },
];

export const writing = [
  {
    title: "สถิติวิทยานิพนธ์แพทย์",
    kind: "สถิติและระเบียบวิธี",
    detail:
      "วางแผนการวิเคราะห์ ทำความสะอาดข้อมูล และเลือกการทดสอบที่เหมาะกับคำถาม จากนั้นเขียนวิธีการกับผลให้วิทยานิพนธ์ของแพทย์ประจำบ้าน เรื่อง collapsibility ของ internal jugular vein กับ hypotension",
  },
  {
    title: "บทความวารสารตามแม่แบบ JCCT",
    kind: "จัดรูปแบบวารสาร",
    detail:
      "จัดโครงบทความ MobileNetV2 ตามแม่แบบ JCCT จัดการคลัง EndNote และตรวจทุกการอ้างอิงกับต้นฉบับ",
  },
  {
    title: "รายงาน LCA",
    kind: "บรรณาธิการเอกสารยาว",
    detail:
      "แก้ไขและจัดรูปแบบรายงาน LCA แบบ cradle-to-gate ทั้งเล่ม ให้หน่วย การอ้างอิง และตารางสอดคล้องกัน",
  },
  {
    title: "จัดหน้าและรายการอ้างอิงวิทยานิพนธ์",
    kind: "แม่แบบและรายการอ้างอิง",
    detail: "จัดหน้าวิทยานิพนธ์ทั้งเล่มตามแม่แบบ CMU รวมหัวข้อ ตาราง เชิงอรรถ และรายการอ้างอิง",
  },
];

export const aiWork = [
  {
    kind: "การอ่าน",
    title: "OCR เอกสารสแกน",
    detail:
      "ระบบอ่านวิทยานิพนธ์ บทความ และหนังสือราชการที่สแกนมาด้วย OCR แล้วตรวจด้วยตาสองรอบที่ความละเอียดต่างกัน เทียบบรรทัดที่ผลไม่ตรง และครอปทุกตัวเลขกับวันที่",
    evidence:
      "OpenThai OCR กับหนังสือเลื่อนตำแหน่งครู และ vision model กับใบผลเลือกตั้ง ตรง 197/197 แถว",
  },
  {
    kind: "การค้นคืน",
    title: "ค้นหลักฐานด้วยความหมาย",
    detail:
      "embedding และ vector index เปลี่ยนคำถามเป็นข้อความที่ตอบคำถามนั้น ทุกคำตอบเก็บไฟล์กับหน้าที่มา ใน RAG-Diary ใช้แนวเดียวกันกับคลังส่วนตัว โดยตรวจความยินยอมก่อนส่งข้อความออกจากเซิร์ฟเวอร์",
    evidence: "pgvector กับ HNSW, consent gate 5 เส้นทาง, export และลบข้อมูลทั้งหมด",
  },
  {
    kind: "คุณภาพ",
    title: "ตรวจงานเขียน",
    detail:
      "AI ชี้จุดที่สงสัยได้ แต่คนเป็นคนตัดสินว่าจะแก้อะไร คลังอ้างอิงตรวจกับต้นฉบับ หัวข้อและตารางตรวจกับแม่แบบ ส่วนเนื้อหาผ่าน text gate สำหรับคำย่อที่ไม่ได้นิยาม ประโยคซ้ำ และนิสัยการใช้เครื่องหมาย",
    evidence:
      "ชุดตรวจ EndNote, ความสอดคล้องกับแม่แบบ และ prose gate ชุดเดียวกับที่ใช้กับเว็บนี้",
  },
  {
    kind: "การสร้าง",
    title: "สร้างเครื่องมือที่งานต้องใช้",
    detail:
      "เมื่อเนื้องานต้องใช้ซอฟต์แวร์ ก็สร้างขึ้นมา มีไดอารี่ที่ค้นด้วยความหมายและวาดภาพจากอารมณ์โดยไม่ส่งข้อความออก มี OCR workbench สำหรับเอกสารราชการ และมีไปป์ไลน์ที่แปลงใบผลเลือกตั้งเป็น CSV",
    evidence: "RAG-Diary (Next.js, Elysia, Supabase, Gemini), OCR workbench, election OCR",
  },
];

export const experience = [
  {
    role: "ที่ปรึกษางานวิจัยและสถิติ (ฟรีแลนซ์)",
    org: "ทำงานระยะไกล",
    period: "มิ.ย. 2566 - ปัจจุบัน",
    bullets: [
      "ค้นแหล่งอ้างอิง ตรวจสอบการอ้างอิงกับต้นฉบับ และให้คำแนะนำเรื่องโครงสร้างเอกสารกับแนวคิด",
      "วิเคราะห์สถิติด้วย SPSS และ PSPP ทั้ง t-test, ANOVA, regression และ reliability แล้วรายงานผล",
      "จัดรูปแบบไฟล์ส่งมอบตามแม่แบบมหาวิทยาลัยและวารสาร และจัดการรายการอ้างอิงใน EndNote",
      "ดูแลงานลูกค้าที่ยังไม่เผยแพร่ภายใต้ข้อตกลงความเป็นส่วนตัว",
    ],
  },
  {
    role: "ผู้ประสานงานโครงการ (ฟรีแลนซ์)",
    org: "กรุงเทพฯ",
    period: "มิ.ย. 2567 - เม.ย. 2568",
    bullets: [
      "ประสานทีมข้ามสายงานในงานเอกสารการเรียนรู้และเอกสารเทคนิค",
      "ออกแบบและตรวจใบงานฝึกอบรมและรายงานภายใน",
      "เก็บต้นฉบับไว้ที่เดียวภายใต้ version control",
      "เป็นตัวกลางระหว่างทีมส่งมอบกับผู้มีส่วนได้ส่วนเสีย",
    ],
  },
];

export const education = [
  {
    degree: "วิทยาศาสตรมหาบัณฑิต (ชีวเทคโนโลยี)",
    school: "มหาวิทยาลัยขอนแก่น",
    extras: [
      "เกรดเฉลี่ย 3.11",
      "สำเร็จการศึกษา กรกฎาคม 2565",
      "คณะเทคโนโลยี",
      "วิทยานิพนธ์: Biochemical methane potential of sugarcane leaves and the specific methanogenic activity of unacclimatised and acclimatised anaerobic mixed cultures in cow dung and rumen fluid",
    ],
  },
  {
    degree: "วิทยาศาสตรบัณฑิต (ชีวเทคโนโลยี)",
    school: "มหาวิทยาลัยขอนแก่น",
    extras: [
      "เกรดเฉลี่ย 2.94",
      "สำเร็จการศึกษา มิถุนายน 2563",
      "คณะเทคโนโลยี",
      "โปรเจกต์: Comparison of the ELISA technique and a selective medium for detecting bacterial fruit blotch caused by Acidovorax citrulli",
    ],
  },
];

export const certification = [
  {
    degree: "Junior Software Developer Bootcamp",
    school: "Generation Thailand",
    extras: [
      "สำเร็จการศึกษา กันยายน 2568",
      "เน้น full stack ด้วย Node.js, React และ MongoDB",
      "ทำงานแบบ agile, ออกแบบ API และใช้ Git",
    ],
  },
  {
    degree: "Digital Intelligence Bootcamp: Google Cloud, Big Data & GenAI",
    school: "depa × OpenIQ Education",
    extras: ["สำเร็จการศึกษา มกราคม 2569", "เนื้อหา Google Cloud, big data และ generative AI"],
  },
  {
    degree: "MongoDB: from the relational model to the document model",
    school: "MongoDB University",
    extras: [
      "สำเร็จการศึกษา 2568",
      "เนื้อหาการย้ายจาก relational schema ไป document model",
      "ลงมือทำ data modelling และ query optimisation",
    ],
  },
  {
    degree: "TOEIC (Listening & Reading)",
    school: "ETS",
    extras: ["คะแนน 570 / 990", "กำลังไต่ไป 785 (CEFR B2)", "เขียนเอกสารเทคนิคเป็นภาษาอังกฤษ"],
  },
];

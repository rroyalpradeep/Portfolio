
<h1 align="center">
  <img width="264" height="264 alt="Fox-Icon" src="https://github.com/user-attachments/assets/49fa5317-0b07-47d9-84cd-74321db96608" /><br>
  🚀 Pradeep Soni – Portfolio
</h1>

<p align="center">
  <strong>Developer | Designer | AI & ML Enthusiast</strong><br>
  <em>Crafting innovative and visually appealing digital solutions</em>
</p>

<p align="center">
  <a href="https://pradeepsoni.tech" target="_blank">
    <img src="https://img.shields.io/badge/Website-pradeepsoni.tech-blue?style=for-the-badge&logo=google-chrome" alt="Portfolio Website">
  </a>
  <a href="mailto:pradeepsoniofficial@gmail.com">
    <img src="https://img.shields.io/badge/Email-pradeepsoniofficial%40gmail.com-red?style=for-the-badge&logo=gmail" alt="Email">
  </a>
  <a href="https://www.linkedin.com/in/pradeepsoniofficial" target="_blank">
    <img src="https://img.shields.io/badge/LinkedIn-Pradeep%20Soni-blue?style=for-the-badge&logo=linkedin" alt="LinkedIn">
  </a>
</p>

---

## 📌 About Me
I’m **Pradeep Soni**, a **Computer Science Engineering student** specializing in **AI & ML** at **Lloyd Institute of Engineering & Technology**.
Full-stack developer with real industry experience at TradeIndia (Infocom Network Pvt. Ltd.), where I work on backend systems, accounts workflows, and production-grade features. Strong technical foundation in React.js, MERN, Django, C++, DSA, and OOP, with a track record of delivering reliable, efficient code.
With **4+ years** of experience in **Data Structures, web development, graphic design, and UI/UX design**, I combine **technical expertise** with **creative problem-solving** to craft dynamic, responsive, and engaging digital solutions.

---


## Experience
	Junior Software Developer at TradeIndia (Infocom Network Private Limited), Sec-137 Noida, Aug 2025 to Present
 Key Responsibilities & Achievements:
- Working in a large-scale B2B e-commerce environment, I am gaining hands-on experience with real-world production systems and backend workflows.
- Successfully completed full knowledge transfer (KT) for the Accounts & Taxation backend module, including understanding invoice workflows, credit notes, and tax calculation logic.
- Over the past 4 months, gained practical experience in production-level backend development
- Implemented the Credit Note Tax Invoicing module and delivered my first production merge to the main branch.
- Appreciated by the Team Lead and Manager for the quality of work, accuracy, and timely delivery.

---

## 🎯 Skills

### **Programming Languages**
- C/C++ (85%)
- JavaScript (80%)
- Python (75%)
- SQL (75%)
- Perl (70%)
- Java (70%)

### **Web Development**
- HTML, CSS, JavaScript
- EJS, Tailwind CSS, Bootstrap
- React.js, Node.js, Express.js
- Django, FastAPI
- REST APIs

### **Databases**
- MySQL, MongoDB
- Firebase Realtime Database
- PostgreSQL

### **Mobile Development**
- Jetpack Compose (Kotlin)
- Firebase SDK

### **Cloud & DevOps**
- AWS (EC2, S3, Lambda Basics)
- CI/CD pipelines
- Azure
- Docker
- Kubernetes

### **Tools**
- Git & GitHub, VS Code, PyCharm, IntelliJ
- Android Studio, Figma
- MS Office, LibreOffice

### **Soft Skills**
- Communication, Teamwork, Time Management, Adaptability

---

## 💼 Featured Projects

### **1. MultiRoleShop - Multi-Role E-Commerce Platform**
Built a Django-based e-commerce platform with multi-role support (Users, Vendors, Admins) featuring OTP authentication, product approval workflows, shopping cart, Razorpay secure online payments, role-based dashboards, secure transactions, product search/filtering, and analytics.
Implemented user management, product listing, password reset, and responsive UI.
**Tech Stacks:** Django, SQLite, HTML, CSS, JavaScript, Tailwind CSS, Razorpay API, SMTP, Pillow.


### **2. Smart Home Automation System**
Wi-Fi-based system to control electrical appliances remotely using an Android app.  
**Tech:** Jetpack Compose, Django REST APIs, Firebase, ESP8266 NodeMCU

### **3. MyBlog**
A dynamic blog platform for reading, writing, and managing tech blogs.  
**Tech:** EJS, CSS, JavaScript, Node.js, Express.js, SQL

### **4. AI-Powered National Health Portal**
Unified digital health portal integrating hospitals, doctors, labs, and patients.  
**Tech:** Next.js, Firebase, Chatbot

### **5. J.A.R.V.I.S – Python AI Computer Assistant**
Voice-controlled desktop assistant for automation and information retrieval.  
**Tech:** Python, SpeechRecognition, NLP, Webbrowser, smtplib

View more projects on [my portfolio](https://pradeepsoni.tech).

---

## 🎓 Education

- **B.Tech in Computer Science & Engineering (AI & ML)** – Lloyd Institute of Engineering & Technology (2022–2026)  
  GPA: 7.7

- **Senior Secondary (PCM)** – Rais Ahmed Inter College (2019–2021)  
  Marks: 81%

---

## 🏆 Achievements & Certifications
- **Secured 4 offer letters** from different companies at the college placement.		July 2025
- **3rd Runner-up** – HashHacks 7.0, University of Delhi (2025)
- **1st Runner-up** – Code-Quest, Lloyd Institute (2023)
- **Network Technician Career Path** – Cisco Networking Academy (2024)
- **Web Development Fundamentals** – ApnaCollege (2023)
- **Policy Workshop** – Niti: The Policy Lab, Kirori Mal College (2025)
- **International Conference Volunteer** Hosted the event at the college campus – LIET

---

## 📫 Contact Me

**Portfolio:** [pradeepsoni.tech](https://pradeepsoni.tech)  
**Email:** [pradeepsoniofficial@gmail.com](mailto:pradeepsoniofficial@gmail.com)  
**Phone:** +91 7890606669  
**LinkedIn:** [https://www.linkedin.com/in/pradeepsoniofficial/](https://www.linkedin.com/in/pradeepsoniofficial/)  

---

<p align="center">
  ⭐ If you like my work, consider giving this repository a star!
</p>

### Supported framework and validation

The static portfolio uses Next.js 16 (Active LTS), React 19, and Node.js 22.13+ (or 24+). Use the committed npm lockfile: `npm ci`, then `npm run typecheck`, `npm run lint`, then `npm run build` and `npm run test:export`. The production export remains in `out/`; serve that directory using a static HTTP server to test what GitHub Pages will host. The deployment workflow remains main-branch/manual only; a feature branch does not publish the site. The pull-request verification workflow builds and tests without deploying.

`npm run lint` checks the live app, its portfolio components and data. `npm run lint:all` also checks inactive legacy UI examples and components; it may surface pre-existing lint findings outside the live route. All TypeScript source, including legacy components, remains typechecked.

For optional local Chromium interaction tests, install Playwright in your Python environment (`python -m pip install playwright`, then `python -m playwright install chromium`) and run `python scripts/smoke-browser.py` after the build. It serves only the local static export on a random loopback port and checks desktop/mobile theme and animation controls, project filters, the four code demos, asset loading and rendering. You may set `CHROMIUM_EXECUTABLE` when using an existing compatible Chromium binary.

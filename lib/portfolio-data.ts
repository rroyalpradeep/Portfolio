export const profile = {
  name: "Pradeep Soni",
  email: "pradeepsoniofficial@gmail.com",
  phoneLabel: "+91 7880606669",
  phoneHref: "tel:+917880606669",
  github: "https://github.com/rroyalpradeep",
  linkedin: "https://www.linkedin.com/in/pradeepsoniofficial",
  resume: "https://rroyalpradeep.github.io/Resume/",
  resumePdf: "https://rroyalpradeep.github.io/Resume/Pradeep%20Soni.pdf",
}

export const stats = [
  ["15+", "Production APIs"],
  ["~60%", "Lower SFA DB overhead"],
  ["350+", "DSA problems solved"],
] as const

export const experience = [
  { title: "Lead Count Dashboard", result: "Consolidated 6+ lead-category queries into one PostgreSQL round trip, reducing SFA dashboard database overhead by ~60%.", tags: ["PostgreSQL", "REST APIs", "Microservices"] },
  { title: "Mini KYC Details APIs", result: "Designed a JSON retrieval API aligned with production SFA schemas and validated data integrity through 15+ structured Postman test scenarios.", tags: ["JSON", "Postman", "API testing"] },
  { title: "Nearby Sellers", result: "Built a location-based retrieval service with dynamic pagination and filtering by PIN code, city and state.", tags: ["REST APIs", "SQL", "Pagination"] },
  { title: "Credit Note Tax Invoicing", result: "Delivered GST-compliant production credit-note invoicing by integrating Accounts, GST and taxation workflows.", tags: ["Integration", "Agile", "Production"] },
]

export const projects = [
  { title: "MyBlog", kind: "blog", date: "May 2025", description: "Technology blogging platform with authenticated CRUD operations, REST endpoints and optimized MySQL queries.", tags: ["Node.js", "Express.js", "MySQL"], url: "https://github.com/rroyalpradeep/MyBlog" },
  { title: "Smart Home Automation", kind: "home", date: "July 2025", description: "Real-time smart home appliance control through a Django REST backend, Firebase sync and a Kotlin Android app.", tags: ["Django", "Firebase", "Kotlin"], url: "https://github.com/rroyalpradeep/Smart_Home_Automation_System" },
  { title: "MultiRoleShop", kind: "shop", date: "November 2025", description: "Multi-role e-commerce platform with role-based access, OTP verification, product approval, checkout and Razorpay integration.", tags: ["Django", "JavaScript", "Tailwind CSS"], url: "https://github.com/rroyalpradeep/Multi_RoleEcom" },
] as const

export const skills = [
  ["Frontend", ["Angular", "TypeScript", "JavaScript", "React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS"]],
  ["Backend", ["Node.js", "Express.js", "NestJS", "Django", "FastAPI", "RESTful APIs", "Microservices"]],
  ["Databases", ["MongoDB", "PostgreSQL", "MySQL", "Redis"]],
  ["Languages", ["JavaScript", "TypeScript", "Python", "Java", "C/C++", "Perl", "SQL"]],
  ["Mobile & connected systems", ["Kotlin", "Jetpack Compose", "Android", "Firebase", "ESP8266"]],
  ["Cloud & DevOps", ["AWS (EC2, S3, Lambda)", "Docker", "Kubernetes", "Jenkins", "CI/CD"]],
  ["Tools & fundamentals", ["Git", "GitHub", "Bitbucket", "Jira", "Postman", "DSA", "OOP", "DBMS", "OS", "Design Patterns"]],
] as const

export const education = [
  ["B.Tech in Computer Science & Engineering", "Dr. A. P. J. Abdul Kalam Technical University, Lucknow", "2022–2026", "8 CGPA"],
  ["Intermediate", "Rais Ahmed Inter College, Itwa", "2019–2021", "81%"],
  ["High School", "Rais Ahmed Inter College, Itwa", "2017–2019", "81%"],
] as const

export const achievements = [
  ["Code-Quest · 1st runner-up", "Lloyd Institute of Engineering and Technology · 2023"],
  ["HashHacks 7.0 · 3rd runner-up", "Cluster of Innovation, University of Delhi · 2025"],
  ["Four campus offers · recognition", "Outstanding performance and multi-company selection · July 2025"],
  ["Pitch Cypher", "Lloyd Institute of Engineering and Technology · 2024"],
  ["Policy Workshop", "Niti: The Policy Lab, Kirori Mal College, University of Delhi · 2025"],
  ["Data Structures & Algorithms in C/C++", "2024"],
  ["International Conference Volunteer", "LIET · 2024"],
] as const

export const codingProfiles = [
  ["GitHub", profile.github], ["LeetCode", "https://leetcode.com/u/pradeep884/"],
  ["HackerRank", "https://www.hackerrank.com/pradeepsonioffi1"],
  ["CodeChef", "https://www.codechef.com/users/pradeep_soni"],
  ["Codolio", "https://codolio.com/profile/rroyalpradeep"],
] as const

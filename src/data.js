// Edit your content here. Put images in /public/images and write the path, e.g. 'images/me.jpg'.
export const profile = {
  name: 'Jealene Mae Ranido',
  email: 'jealeneranido28@gmail.com',
  phone: '+63 935 971 8924',
  photo: 'images/jealenemaeranido-id-pic.jpg',
  github: 'https://github.com/mayalwicious',
  linkedin: 'https://www.linkedin.com/in/jealene-mae-ranido-19034443b/',
  repo: '',          // FurEver Paw Care repository
  demo: '',          // FurEver Paw Care live website, full https:// link
  demoVideo: '',     // local MP4 like 'videos/furever-demo.mp4' OR a YouTube/Loom link
  resume: '',        // put your PDF in /public and write the file name, e.g. 'Jealene-Ranido-Resume.pdf'
  formEndpoint: '',  // e.g. your Formspree URL
}

export const about = {
  quote: 'Building software end-to-end taught me both how to craft intuitive systems and how to verify that they hold up in the real world.',
  leadName: 'Hi, I’m Jealene Mae Ranido,',
  paragraphs: [
    'a fourth-year Bachelor of Science in Information Technology student, web & mobile developer, and aspiring Quality Assurance Engineer.',
    'With hands-on experience in full-stack web and mobile development, UI/UX design, project leadership, debugging, and software testing, I have developed a strong appreciation for building reliable and user-friendly applications.',
    'As the project leader and main programmer of our capstone, FurEver Paw Care, I gained experience throughout the software development lifecycle — including UI/UX prototyping, API integration, database management, ISO/IEC 25010 evaluation, and testing.',
    'I am open to OJT and entry-level opportunities across QA testing, web and junior software development, UI/UX, and IT roles — ready to apply my technical foundation and grow within a collaborative team.',
  ],
  highlights: [
    { value: '4×', label: "Dean's Lister", detail: '4 Semesters · USTP Jasaan' },
    { value: 'First', label: 'Author – Published Research', detail: 'ISO/IEC 25010 Study' },
    { value: '2', label: 'Full-Stack Portals', detail: 'Web & Mobile Capstone' },
  ],
  facts: [
    ['Program', 'BS Information Technology (Expected 2027)'],
    ['Focus', 'Web & Mobile Dev, QA Testing & UI/UX Design'],
    ['Strengths', 'Collaborative leadership, active listening, detail-oriented & eager to learn'],
    ['Open to', 'QA, Web & Software Dev, UI/UX & IT Roles'],
  ],
  pillars: [
    {
      num: '01',
      title: 'Lead with people, listen to every idea',
      text: 'I genuinely enjoy collaborating and leading alongside a team — creating space for everyone’s ideas, keeping communication open, and turning shared input into organized action from kickoff to defense.',
    },
    {
      num: '02',
      title: 'Detail-oriented builder & tester',
      text: 'Because I’ve built both UI and backend integrations, I notice small edge cases and inconsistencies early — inspecting requests in Postman, isolating root causes, and writing clear reproduction steps.',
    },
    {
      num: '03',
      title: 'Grounded in quality standards',
      text: 'From practicing structured test scenarios on purchase workflows to evaluating our capstone with ISO/IEC 25010, I treat quality as measurable across reliability, usability, and function.',
    },
    {
      num: '04',
      title: 'Eager to learn & steady in ownership',
      text: 'Whether picking up automated testing tools, refining SQL queries, or learning from feedback and code reviews, I stay curious, coachable, and consistent in seeing tasks through.',
    },
  ],
}

export const skills = [
  ['Testing and quality', ['Software testing fundamentals', 'Postman', 'Debugging']],
  ['Frontend', ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Vite']],
  ['Backend and data', ['Node.js', 'Express.js', 'Supabase', 'PostgreSQL']],
  ['Design and collaboration', ['Figma', 'UI/UX design', 'GitHub', 'Visual Studio Code']],
  ['Professional & collaboration skills', ['System documentation', 'Technical research', 'Collaborative leadership', 'Active listening']],
]

export const learning = [
  ['Playwright / Cypress', 'Automated end-to-end UI testing', 'test'],
  ['SQL joins & indexing', 'Strengthening PostgreSQL & Supabase queries', 'db'],
  ['Postman test scripts', 'Writing API assertions and collections', 'api'],
  ['ISTQB fundamentals', 'Structured test design and bug reporting', 'qa'],
]

export const features = [
  ['Clinic management', 'Daily veterinary clinic operations in the web admin portal.', ['images/web-portal/welcomescreen.jpg', 'images/web-portal/loginscreen.jpg'], 'Web · Admin portal'],
  ['Pet health records', 'Electronic records for each pet.', '', 'Web · Admin portal'],
  ['Appointments', 'Scheduling and managing clinic visits.', '', 'Web & Mobile'],
  ['Pet monitoring', 'Keeping track of a pet’s condition.', '', 'Web & Mobile'],
  ['Telemedicine', 'Real-time remote consultation.', '', 'Web & Mobile'],
  ['SMS reminders', 'Notifications and reminders sent by text.', '', 'Web · Admin portal'],
  ['Inventory and products', 'Managing clinic stock and product listings.', '', 'Web · Admin portal'],
  ['Announcements and tutorials', 'Clinic updates and guides for pet owners.', '', 'Web & Mobile'],
  ['Owner mobile app', 'Mobile user portal giving pet owners convenient access to veterinary services.', ['images/app-portal/welcomescreen-app.jpg', 'images/app-portal/loginscreen-app.jpg', 'images/app-portal/signup-screen.jpg'], 'Mobile · User portal'],
]

// Your published capstone paper. Fill in what you have; empty fields are hidden.
export const publication = {
  title: 'A Web and Mobile-Based Veterinary Clinic Management System with Pet Monitoring, Real-Time Telemedicine and SMS Integration',
  authors: ['Jealene Mae H. Ranido', 'Alexis Kate N. Pensona', 'Kirk Y. Aclo', 'Ella Mae P. Cayanong'],
  venue: 'Cognizance Journal of Multidisciplinary Studies (Vol. 6, Issue 5, ISSN: 0976-7797)',
  year: '2026',
  doi: '10.47760/COGNIZANCE.2026.V06I05.011',
  link: 'https://doi.org/10.47760/COGNIZANCE.2026.V06I05.011',
  academiaLink: 'https://www.academia.edu/167597174/A_Web_and_Mobile_Based_Veterinary_Clinic_Management_System_with_Pet_Monitoring_Real_Time_Telemedicine_and_SMS_Integration',
  summary: 'Proposes a web and mobile veterinary clinic management system for Balingasag Dog and Cat Pet’s Clinic, combining electronic health records, automated appointment scheduling, inventory management, pet monitoring, real-time telemedicine, and SMS notifications. Developed using Agile methodology and evaluated with the ISO/IEC 25010 software quality model.',
}

export const myRole = [
  'Led the team as project leader',
  'Main programmer for system development and implementation',
  'Designed the UI/UX and built the interfaces',
  'Worked on database and system integration',
  'Tested and debugged the system',
  'Main contributor to research and technical documentation',
]

export const experience = [
  [
    'Capstone: Project Leader and Main Programmer',
    'FurEver Paw Care',
    'Led a collaborative development project and handled major programming responsibilities. Participated in debugging, identifying functional issues, testing implemented features, resolving errors, and validating system workflows throughout development.',
  ],
  [
    'Software Testing Practice',
    'QA Assessment Activity',
    'Completed a practical QA assessment involving test scenarios and a product purchasing workflow, gaining initial exposure to structured software testing activities.',
  ],
  [
    'Academic Development Work',
    'University Projects',
    'Developed web-based information systems, designed mobile interfaces, integrated APIs, and prepared technical documentation as part of collaborative academic projects.',
  ],
]

export const education = {
  eyebrow: 'Tertiary · 2023 – Present · Expected Graduation 2027',
  degree: 'Bachelor of Science in Information Technology',
  school: 'University of Science and Technology of Southern Philippines (USTP) — Jasaan Campus',
  campus: 'Lower Jasaan, Jasaan, Misamis Oriental',
  gpa: '1.60',
  gpaLabel: "Recent GPA · Dean's List",
  gpaNote: 'AY 2025–2026 (1st & 2nd Sem)',
  milestones: [
    {
      period: '2023–2026',
      title: "Consistent Dean's Lister (4× Honors)",
      detail: 'Earned Second and Third Honors across consecutive semesters, recognized by the Society of Computer Enthusiasts.',
    },
    {
      period: '2026',
      title: 'Defended Capstone & Published Research',
      detail: 'Led and programmed FurEver Paw Care (Web & Mobile) and published as first author in Cognizance Journal of Multidisciplinary Studies (ISO/IEC 25010).',
    },
    {
      period: '2024–2025',
      title: 'NSTP Recognition & Specialized Training',
      detail: 'Awarded Best in Project Proposal (NSTP-CWTS), completed Wadhwani Ignite Philippines (42 hours) and eTESDA Workplace Data Privacy.',
    },
  ],
  focusAreas: [
    'Web & Mobile Development',
    'Software Testing & Quality Assurance',
    'ISO/IEC 25010 Evaluation',
    'Database Systems (PostgreSQL)',
    'UI/UX Design & Prototyping',
    'REST APIs & Debugging',
    'Technical Research & Documentation',
  ],
  secondary: {
    eyebrow: 'Senior High School · 2021 – 2023',
    strand: 'Accountancy, Business and Management (ABM)',
    school: "St. Rita's College of Balingasag",
    location: 'Brgy. 3, Balingasag, Misamis Oriental',
    honor: 'Graduated With Academic Distinction',
    note: 'Built a foundation in business processes, accounting logic, and structured documentation before transitioning into BS Information Technology — useful when testing real-world clinic and purchasing workflows.',
  },
}

// Add your achievement or certificate photos in /public/images/achievements/.
// Example entry:
// { title: 'Best Capstone Project', org: 'USTP Jasaan', year: '2026', image: 'images/achievements/capstone-award.jpg', note: 'Awarded during capstone defense.' }
export const deansList = [
  {
    title: "Dean's List — Third Honors",
    org: 'USTP Jasaan · 2nd Sem AY 2023–2024',
    year: 'July 2025',
    image: 'images/achievements/deanslist2.jpg',
    note: 'Recognized by the Society of Computer Enthusiasts during the 2025 Recognition Ceremony.',
  },
  {
    title: "Dean's List — Second Honors",
    org: 'USTP Jasaan · 1st Sem AY 2024–2025',
    year: 'July 2025',
    image: 'images/achievements/deanslist3.jpg',
    note: 'Awarded for outstanding academic performance in the BSIT program.',
  },
  {
    title: "Dean's List — Third Honors (GPA 1.60)",
    org: 'USTP Jasaan · AY 2025–2026',
    year: 'June 2026',
    image: 'images/achievements/deanslist.jpg',
    note: 'Recognized for both 1st and 2nd Semester, awarded June 11, 2026.',
  },
  {
    title: 'Certificates of Recognition — Third Honors',
    org: 'USTP Jasaan · AY 2025–2026',
    year: 'June 2026',
    image: 'images/achievements/deanslist1.jpg',
    note: 'Consecutive 1st and 2nd Semester Dean’s List awards (GPA 1.60).',
  },
]

export const achievements = [
  {
    title: 'Best in Project Proposal — Certificate of Recognition',
    org: 'USTP Jasaan · NSTP',
    year: 'June 2024',
    image: 'images/achievements/nstp-best-proposal.jpg',
    note: '“Implementing Community Needs Assessment through Collaborative Intervention Planning in Upper Jasaan.”',
  },
  {
    title: 'Civic Welfare Training Service — Certificate of Completion',
    org: 'USTP Jasaan · NSTP AY 2023–2024',
    year: 'June 2024',
    image: 'images/achievements/nstp-completion.jpg',
    note: 'Successfully completed the National Service Training Program (CWTS), awarded June 20, 2024.',
  },
  {
    title: 'Values Formation — Certificate of Attendance',
    org: 'USTP Jasaan · Office of Student Affairs',
    year: 'October 2025',
    image: 'images/achievements/certs.jpg',
    note: 'Theme: “Living with Purpose, Leading with Values: Strengthening Service, Integrity, and Leadership in Student Life.”',
  },
  {
    title: 'Ignite Philippines — Certificate of Content Completion',
    org: 'Wadhwani Foundation · 42 hours',
    year: 'November 2025',
    image: 'images/achievements/certs3.jpg',
    note: 'Completed 42 hours of training in ideation, business modeling, and financial planning.',
  },
  {
    title: 'Practicing Data Privacy in the Workplace',
    org: 'TESDA Online Program',
    year: 'December 2025',
    image: 'images/achievements/certs2.jpg',
    note: 'Completed the eTESDA course on workplace data privacy practices.',
  },
  {
    title: 'Certificate of Publication — Peer-Reviewed Journal',
    org: 'Cognizance Journal of Multidisciplinary Studies',
    year: 'May 2026',
    image: 'images/achievements/certs1.jpg',
    note: 'Published Vol. 6, Issue 5 (ISSN: 0976-7797, Impact Factor 5.183) for our FurEver Paw Care research paper.',
  },
  {
    title: 'Mental Health Forum — Certificate of Attendance',
    org: 'USTP Jasaan · Office of Student Affairs',
    year: 'November 2026',
    image: 'images/achievements/certs4.jpg',
    note: 'Theme: “Lived Experiences Heard: Real Voices, Real Change.”',
  },
  {
    title: 'Capstone Defense Presentation',
    org: 'USTP Jasaan · FurEver Paw Care',
    year: '2026',
    image: 'images/achievements/capstonedefense.jpg',
    note: 'Presenting the FurEver Paw Care web admin dashboard to the defense panel.',
  },
  {
    title: 'Capstone Defense — Dashboard Walkthrough',
    org: 'USTP Jasaan · FurEver Paw Care',
    year: '2026',
    image: 'images/achievements/capstonedefense1.jpg',
    note: 'With our capstone team after showcasing the live system.',
  },
  {
    title: 'Capstone Defended — FurEver Paw Care',
    org: 'USTP Jasaan',
    year: '2026',
    image: 'images/achievements/capstonedefended.jpg',
    note: 'Successfully presented and defended our web and mobile veterinary clinic management system.',
  },
  {
    title: 'Capstone Team — Defense Day',
    org: 'FurEver Paw Care',
    year: '2026',
    image: 'images/achievements/capstonedefended1.jpg',
    note: 'Celebrating a successful defense with the capstone development team.',
  },
]

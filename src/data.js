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

export const skills = [
  ['Testing and quality', ['Software testing fundamentals', 'Postman', 'Debugging']],
  ['Frontend', ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Vite']],
  ['Backend and data', ['Node.js', 'Express.js', 'Supabase', 'PostgreSQL']],
  ['Design and collaboration', ['Figma', 'UI/UX design', 'GitHub', 'Visual Studio Code']],
  ['Communication', ['System documentation', 'Technical research']],
]

export const learning = [
  ['Playwright / Cypress', 'Automated end-to-end UI testing'],
  ['SQL joins & indexing', 'Strengthening PostgreSQL & Supabase queries'],
  ['Postman test scripts', 'Writing API assertions and collections'],
  ['ISTQB fundamentals', 'Structured test design and bug reporting'],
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
  title: 'A Web and Mobile-Based Veterinary Clinic Management System with Pet Monitoring, Real-Time Telemedicine, and SMS Integration',
  authors: ['Jealene Mae Ranido'], // add your co-authors in the order they appear in the paper
  venue: '',     // journal or conference name
  year: '',      // e.g. '2026'
  link: 'https://www.academia.edu/167597174/A_Web_and_Mobile_Based_Veterinary_Clinic_Management_System_with_Pet_Monitoring_Real_Time_Telemedicine_and_SMS_Integration',
  doi: '',       // e.g. '10.1234/abcd.5678' (without https://doi.org/)
  summary: '',   // 1-3 sentences from your abstract, in plain words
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
  ['Capstone: project leader and main programmer', 'FurEver Paw Care', 'Led a collaborative project, did the main programming, and helped prepare and present it at our capstone defense.'],
  ['QA assessment activities', 'Testing practice', 'Worked with test scenarios and tested a product purchasing workflow.'],
  ['Academic development work', 'University projects', 'Built web-based information systems, designed mobile interfaces, worked with APIs, and wrote technical documentation as part of team projects.'],
]

// Add your achievement or certificate photos in /public/images/achievements/.
// Example entry:
// { title: 'Best Capstone Project', org: 'USTP Jasaan', year: '2026', image: 'images/achievements/capstone-award.jpg', note: 'Awarded during capstone defense.' }
export const achievements = [
  {
    title: "Dean's List — Third Honors (GPA 1.60)",
    org: 'USTP Jasaan',
    year: 'AY 2025–2026',
    image: 'images/achievements/deanslist.jpg',
    note: 'Recognized for both 1st and 2nd Semester, awarded June 11, 2026.',
  },
  {
    title: 'Certificates of Recognition — Third Honors',
    org: 'USTP Jasaan',
    year: 'June 2026',
    image: 'images/achievements/deanslist1.jpg',
    note: 'Consecutive 1st and 2nd Semester Dean’s List awards (GPA 1.60).',
  },
  {
    title: 'Capstone Defended — FurEver Paw Care',
    org: 'USTP Jasaan',
    year: 'Capstone Defense',
    image: 'images/achievements/capstonedefended.jpg',
    note: 'Presented and defended our web and mobile veterinary clinic management system.',
  },
  {
    title: 'Capstone Defense Presentation',
    org: 'FurEver Paw Care',
    year: 'Capstone Defense',
    image: 'images/achievements/capstonedefense.jpg',
    note: 'Presenting the FurEver Paw Care web admin dashboard to the defense panel.',
  },
  {
    title: 'Capstone Team — Defense Day',
    org: 'FurEver Paw Care',
    year: 'Capstone Defense',
    image: 'images/achievements/capstonedefended1.jpg',
    note: 'Celebrating a successful defense with the capstone development team.',
  },
]

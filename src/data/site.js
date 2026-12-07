export const site = {
  introduction: 'Final-year Computer Science student exploring Business Analytics and Product Management — turning ideas, insights and user needs into practical, people-centred solutions.',
  portrait: '/images/hero-portrait.png',
  cvUrl: '/documents/Mpho_Murashiwa_CV_Updated.pdf',
};
export const careerFocus = {
  label: '01 / WHERE I FIT',
  heading: 'Three things that define me',
  annotation: 'me!',
  default: {
    heading: 'A little bit of all three.',
    description: 'I enjoy bringing these different worlds together.',
  },
  circles: [
    { id: 'technology', label: 'Technology', word: 'build', color: '#8F8BDB', outline: '#77739D', cx: 205, cy: 170, labelX: 183, labelY: 128, heading: 'My foundation.', description: 'Computer Science, computational thinking and building solutions.' },
    { id: 'data', label: 'Data', word: 'understand', color: '#E79CB9', outline: '#AA6C85', cx: 355, cy: 170, labelX: 377, labelY: 128, heading: 'My analytical side.', description: 'Finding patterns, asking questions and making informed decisions.' },
    { id: 'people', label: 'People & Business', word: 'create value', color: '#95C8BA', outline: '#638D83', cx: 280, cy: 300, labelX: 280, labelY: 348, heading: 'My understanding of value.', description: 'Understanding people, products and business needs.' },
  ],
};

export const selectedProjects = [
  {
    id: 'toodle',
    title: 'Toodle — Tutor Management System',
    description: 'Built for the School of Computer Science and Applied Mathematics.',
    liveUrl: 'https://toodle-neon.vercel.app/',
    caseStudyUrl: null,
    images: [
      { src: '/images/projects/toodle-sign-in.png', alt: 'Toodle sign-in page', caption: 'Sign-in page' },
      { src: '/images/projects/toodle-dashboard.png', alt: 'Toodle administration dashboard', caption: 'Administration dashboard' },
    ],
  },
  {
    id: 'unisquare',
    title: 'UniSquare — Campus Marketplace',
    description: 'A marketplace built for Wits students.',
    liveUrl: 'https://nice-water-0d3098403.1.azurestaticapps.net/',
    caseStudyUrl: null,
    images: [
      { src: '/images/projects/unisquare-landing.png', alt: 'UniSquare campus marketplace landing page', caption: 'Landing page' },
      { src: '/images/projects/unisquare-marketplace.png', alt: 'UniSquare student marketplace dashboard', caption: 'Student marketplace' },
    ],
  },
  {
    id: 'afma',
    title: 'AFMA — Church Website',
    description: 'A website for The Apostolic Faith Mission of Africa.',
    liveUrl: 'https://afma-portfolio-web.vercel.app/',
    caseStudyUrl: null,
    images: [
      { src: '/images/projects/afma-homepage.png', alt: 'The Apostolic Faith Mission of Africa homepage with a burgundy background and church introduction', caption: 'Homepage' },
      { src: '/images/projects/afma-history.png', alt: 'AFMA history section showing three generations of church leadership in framed portraits', caption: 'Church history' },
    ],
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio',
    description: 'Two versions. One evolving story.',
    liveUrl: null,
    caseStudyUrl: null,
    images: [
      { src: '/project2.png', alt: 'V1 — original blue-and-white personal portfolio', caption: 'V1 — Original', liveUrl: 'https://portfolio-website-2fu14nf8r-chipoza.vercel.app/', linkLabel: 'View V1' },
      { src: '/images/projects/portfolio-v2.png', alt: 'V2 — approved charcoal-and-pink personal portfolio hero', caption: 'V2 — Current' },
    ],
  },
];

export const journey = {
  label: '03 / MY JOURNEY',
  title: 'It all started with a little curiosity',
  preview: 'From wondering how everyday things work to discovering what goes into creating them.',
  chapters: [
    {
      id: 'curiosity',
      title: 'How does it work?',
      paragraphs: [
        "I've always been curious about why things work the way they do. Studying Computer Science fed that curiosity in ways I hadn't anticipated.",
        'Even something as ordinary as waiting for a lift became an opportunity to think about algorithms and figure out which of the three would arrive first. Seeing concepts from the classroom come alive in everyday life was incredibly liberating.',
      ],
    },
    {
      id: 'data',
      title: 'What can data tell us?',
      paragraphs: [
        'In 2025, I was selected for the Wits MSS Data Science Interest Group to represent Wits in national competitions, which introduced me to another fascinating side of technology.',
        'I began to appreciate the power of data, the insights we could uncover from it, and the significant role it plays in artificial intelligence.',
      ],
    },
    {
      id: 'development',
      title: 'Then everything clicked.',
      paragraphs: [
        "My final year introduced me to Software Development, and I couldn't have anticipated how much I would enjoy it.",
        "I genuinely looked forward to every Software Design lecture and didn't want to miss one. Practices and frameworks I had encountered during vacation work suddenly made sense. Learning from an industry professional helped me understand how each stage of development fits into the bigger picture.",
        'I discovered just how much happens before a single line of code is written.',
        'When our group projects began, I naturally found myself taking initiative in planning, organising meetings, defining product backlogs, dividing responsibilities and managing our work tracker.',
        'I earned a high A in Software Development, but beyond the mark, I discovered just how much I enjoyed taking on responsibilities similar to those of a product owner.',
      ],
    },
  ],
  ending: ['Was it stressful? Absolutely.', 'But I loved it.'],
};

export const beyondScreen = {
  label: '04 / BEYOND THE SCREEN',
  title: 'There’s a little more to me',
  description: 'A few parts of my life that have shaped how I show up.',
  categories: [
    {
      id: 'leadership',
      title: 'Leadership',
      caption: 'Taking initiative has been part of my journey for a long time.',
      images: [
        { src: '/images/beyond/leadership-signing.jpeg', alt: 'Mpho signing a document at the Learner Executive Council inauguration', caption: 'Learner Executive Council Inauguration' },
        { src: '/images/beyond/leadership-group.jpeg', alt: 'Learner leaders in school blazers beneath red balloons for Valentine’s Day initiatives', caption: 'Valentine’s Day Initiatives' },
      ],
    },
    {
      id: 'netball',
      title: 'Netball',
      caption: 'Netball taught me teamwork, discipline and showing up for others.',
      images: [
        { src: '/images/beyond/netball-action.jpeg', alt: 'Mpho in action during a netball game', caption: 'On the netball court.' },
        { src: '/images/beyond/netball-team.jpeg', alt: 'A netball team together on an outdoor court at night', caption: 'The team, under the lights.' },
      ],
    },
    {
      id: 'athletics',
      title: 'Athletics',
      caption: 'Athletics taught me resilience, focus and the value of steady effort.',
      images: [
        { src: '/images/beyond/athletics-hurdles.jpeg', alt: 'Athletes clearing hurdles on a grass track', caption: 'Over the hurdles.' },
        { src: '/images/beyond/athletics-podium.jpeg', alt: 'An athletics medal presentation on a podium', caption: 'On the podium.' },
      ],
    },
    {
      id: 'parkrun',
      title: 'Parkrun',
      caption: 'Parkrun is one of the ways I stay active, present and moving forward.',
      images: [
        { src: '/images/beyond/parkrun-group.jpeg', alt: 'A group selfie at parkrun', caption: 'Together at parkrun.' },
      ],
    },
  ],
};
// Certificate wording checked against the original images; team context supplied by Mpho.
// Add completed professional certifications as another group with the same entry schema.
export const recognition = {
  groups: [
    { id: 'awards', title: 'Awards & Achievements', entries: [
      { id: 'ibm-z-2025', title: 'IBM Z Datathon', result: 'First Place — South Africa', year: '2025', description: 'Global data science competition.', context: 'Team achievement · IBM & Shooting Stars Foundation', accent: 'gold', src: '/datathon1.png', alt: 'Certificate awarded to Mpho Murashiwa for First Position at TUT, South Africa in the IBM Z Datathon 2025.' },
      { id: 'dirisa-2025', title: 'Annual DIRISA Student Datathon Challenge', result: 'Third Place — Research', year: '2025', description: 'National data science and research competition.', context: 'Team achievement · DIRISA (CSIR)', accent: 'bronze', src: '/images/certificates/dirisa-research-achievement-2025.png', pdfUrl: '/documents/DIRISA_Research_Achievement_2025.pdf', alt: 'Certificate awarded to Mpho L. Murashiwa, University of the Witwatersrand, for third place research at the Annual DIRISA Student Datathon Challenge, 30 November–3 December 2025.' },
      { id: 'ibm-z-ambassador-2026', title: 'IBM Z Datathon 2026', result: 'Campus Ambassador', year: '2026', context: 'Campus Ambassador at Wits University.', src: '/images/certificates/ibm-z-campus-ambassador-2026.png', pdfUrl: '/documents/IBM_Z_Datathon_2026_Campus_Ambassador.pdf', alt: 'Certificate of Appreciation presented to Mpho Murashiwa for support as a Campus Ambassador at Wits University during the IBM Z Datathon 2026.' },
    ] },
    { id: 'learning', title: 'Continuous Learning', entries: [
      { id: 'green-digital-2026', title: 'Green Digital Infrastructure Training', result: 'Certificate of attendance', year: '2026', src: '/greendigitalcert.png', alt: 'Certificate of attendance presented to Mpho Murashiwa for Green Digital Infrastructure Training on 16–17 April 2026.' },
      { id: 'agile-foundations-2026', title: 'Introduction to Foundations of Agile and Frameworks', result: 'Certificate of completion', year: '2026', context: 'Simplilearn SkillUp', src: '/images/certificates/agile-foundations-2026.png', pdfUrl: '/documents/Introduction-to-Foundations-of-Agile-and-Frameworks.pdf', alt: 'Simplilearn SkillUp certificate of completion awarded to Mpho Murashiwa for Introduction to Foundations of Agile and Frameworks in 2026.' },
      { id: 'product-management-basics-2026', title: 'Product Management Basics', result: 'Certificate of completion', year: '2026', issuer: 'Simplilearn', completedOn: '2026-12-07', certificateCode: '11132044', context: 'Simplilearn SkillUp', src: '/images/certificates/product-management-basics-2026.png', pdfUrl: '/documents/Project-Management-Basics.pdf', alt: 'Simplilearn SkillUp certificate of completion awarded to Mpho Murashiwa for Product Management Basics in 2026, certificate code 11132044.' },
    ] },
  ],
};

// Toolkit supplied by Mpho; no proficiency ratings or expertise claims.
export const toolkit = {
  label: '06 / MY TOOLKIT',
  heading: 'What I bring to the table',
  columns: [
    { id: 'build', title: 'Build', subtitle: 'Software & Technology', accent: '#8F8BDB', groups: [
      { label: 'Languages & Web Technologies', skills: ['Python', 'Java', 'C++', 'JavaScript', 'HTML', 'CSS'] },
      { label: 'Development', skills: ['React', 'Node.js', 'Express', 'Tailwind CSS'] },
      { label: 'Tools & Practices', skills: ['Git', 'GitHub', 'REST APIs', 'Software Testing'] },
    ] },
    { id: 'understand', title: 'Understand', subtitle: 'Data & Analytics', accent: '#E79CB9', groups: [
      { label: 'Analytics', skills: ['SQL', 'Data Cleaning', 'Exploratory Data Analysis'] },
      { label: 'Libraries', skills: ['Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn'] },
      { label: 'Methods', skills: ['Machine Learning', 'Predictive Modelling', 'Data Visualisation'] },
    ] },
    { id: 'shape', title: 'Shape', subtitle: 'Product & Business', accent: '#95C8BA', groups: [
      { label: 'Planning & Modelling', skills: ['Requirements Analysis', 'Product Backlogs', 'Project Planning', 'UML'] },
      { label: 'Methodologies & Frameworks', skills: ['Agile', 'Scrum', 'Waterfall', 'Kanban'] },
      { label: 'Delivery & Tools', skills: ['Documentation', 'Task Prioritisation', 'Work Tracking', 'Jira', 'Trello'] },
    ] },
  ],
  interpersonal: { label: 'Professional & Interpersonal Skills', skills: ['Public Speaking', 'Presentations', 'Leadership', 'Communication', 'Problem-Solving', 'Attention to Detail', 'Time Management', 'Diplomacy', 'Team Collaboration'] },
};

export const contact = {
  label: "07 / LET'S CONNECT",
  heading: 'Great things begin with a conversation',
  description: "I'm open to graduate opportunities, collaborations and meaningful conversations.",
  email: 'mphomurashiwa@gmail.com',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mpho-murashiwa/' },
    { label: 'GitHub', href: 'https://github.com/Mpho10111' },
    { label: 'Email', href: 'mailto:mphomurashiwa@gmail.com' },
  ],
};

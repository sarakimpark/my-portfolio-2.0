import type { Project, Experience, Education, LifeMilestone, SocialLink, StoryEntry } from "@/types";

export const siteConfig = {
  name: "Sara Park",
  title: "Software Engineer",
  /** Used for search results and link previews */
  shortDescription:
    "Full stack software engineer in Los Angeles, building intuitive, user-centered web experiences that make a real impact on people's everyday lives.",
  resumeUrl: "/resume.pdf",
  email: "sara.kimpark1@gmail.com",
  profileImage: "/profile.jpg",
  designCredit: "Sara Kim Park",
  /** Homepage hero */
  heroNote: { prefix: "currently: building", highlight: "Highpoint Learning", emoji: "👩🏻‍💻" },
  heroPhrases: ["Software Engineer", "Content Creator", "Creative Problem Solver"],
  heroFacts: [
    { label: "Focus", value: "Full Stack" },
    { label: "Status", value: "Open to Work", indicator: true },
    { label: "Based in", value: "Los Angeles" },
  ],
  heroBio: "Ex-Chegg · UT Austin",
};

export const about = {
  location: "Los Angeles, CA",
  email: "sara.kimpark1@gmail.com",
  bioParagraphs: [
    "Hi! I'm Sara, a software engineer who loves turning ideas into real products and finding creative ways to solve problems for the people using them.",
    "My journey started on the pre-med track, in biochemistry, where I was drawn to the pathways that turn simple reactants into a final product. After college, I taught high school math and found the same thrill: there are many ways to solve a problem, and I loved helping students break down complex ones and find the best approach. When my classroom moved online during the COVID-19 pandemic, I started building online curriculum and interactive tools for my students and realized coding brought together everything I loved: creativity, problem-solving, and work that makes a tangible difference. When an engineering offer and a medical school acceptance arrived at the same time, I chose engineering.",
    "At Chegg, I worked on the Commerce Web team, where I rebuilt checkout around a new payments platform and helped bring Google Pay to users. I also launched localized pricing for South Korean users and built VPN-based region detection to keep that pricing from being bypassed. My favorite part was seeing that work show up both as a smoother checkout for users and as real revenue for the business. Today, I'm applying what I've learned to build a student management platform for a local learning center, bringing me back to the education space where my coding journey began.",
    "I'm also a content creator, which has sharpened my sense of how people respond to what they see on a screen. That carries into how I build software: I care not just about how something works, but how it looks, feels, and resonates with the people using it. Outside of work, you'll find me cooking, golfing, traveling, or exploring Los Angeles as a recent transplant.",
  ],
  skills: [
    "Javascript",
    "React",
    "React Native",
    "Redux",
    "TypeScript",
    "Python",
    "GraphQL",
    "Node.js",
    "Express.js",
    "Next.js",
    "HTML & CSS",
    "Styled Components",
    "Jest",
    "PostgreSQL",
    "Sequelize",
    "MySQL",
    "MongoDB",
    "AWS",
    "Vercel",
  ],
};

  export const projects: Project[] = [
    {
    id: "1",
    title: "Highpoint Learning",
    subtitle: "Web Development",
    category: "web",
    description: "Centralized student management platform to streamline enrollment, tuition tracking, and session scheduling for a local learning center",
    longDescription:
      "A full-stack centralized student management platform for a local education business to replace fragmented spreadsheets and manual recordkeeping. The application enables administrators to manage student enrollment, track prepaid tuition hours and payments, and coordinate session scheduling in one place. Designed as a secure, multi-user application with real-time visibility into student records, remaining hours, and payment activity, helping streamline administrative workflows and improve operational efficiency.",
    techStack: ["Next.js (React + Node.js)", "TypeScript", "Tailwind CSS", "shadcn/ui", "REST API", "PostgreSQL", "Supabase", "Vercel", "Software Development Life Cycle (SDLC)"],
    imageUrl: "/projects/highpoint-learning.svg",
    githubUrl: "",
    },
    {
    id: "2",
    title: "saraandraypark.com",
    subtitle: "Web Development",
    category: "web",
    description: "Customized wedding website built with Squarespace, featuring custom design and code-injected functionality",
    longDescription:
      "Custom wedding website built with a Squarespace template and enhanced with code injection to create a personalized and interactive experience. I customized the homepage with a video background and fallback image, added a Korean-English language toggle for bilingual guests, and integrated WithJoy’s RSVP functionality through custom code injection. I also added a CTA linking to a Zola gift registry, extending the template’s functionality while maintaining a cohesive and responsive user experience.",
  techStack: ["JavaScript", "HTML", "CSS", "Squarespace", "WithJoy", "Zola"],
  imageUrl: "/projects/wedding-website.svg",
  githubUrl: "https://www.saraandraypark.com/",
  },
  {
    id: "3",
    title: "Orchid",
    subtitle: "Web Development",
    category: "web",
    description: "E-commerce website with an intuitive shopping experience",
    longDescription:
      "Orchid is a full-stack e-commerce capstone built with a team of engineers. The site includes product browsing, cart management, and a complete shopping experience with a focus on responsive design and reusable UI components. I was responsible for developing the Related Items & Comparison component, including related product and outfit lists, product comparison modals, item removal functionality, and navigation to product detail pages.",
    techStack: ["React", "Styled Components", "Node.js", "Express.js", "Axios", "Jest"],
    imageUrl: "/projects/orchid.svg",
    githubUrl: "https://github.com/rfe2210-FEC-Orchid/FrontEndCapstone",
  },
  {
    id: "4",
    title: "Fuzzy Friends",
    subtitle: "Web Development",
    category: "web",
    description: "Social networking app for pet owners to connect and share",
    longDescription:
      "Fuzzy Friends is a minimum viable product (MVP) social platform where pet owners can discover and connect with other pets through a swipe-based matching experience. Users can swipe right to match or left to pass, and matched users can chat with each other. I was primarily responsible for developing the chat functionality and messaging experience for matched pet owners.",
    techStack: ["TypeScript", "React", "Vite", "Material UI", "Tailwind CSS", "Jest", "Auth0", "Axios", "MongoDB"],
    imageUrl: "/projects/fuzzy-friends.svg",
    githubUrl: "https://github.com/Emerald-Lake/fuzzy-friends",
  },
  {
    id: "5",
    title: "Merge",
    subtitle: "Mobile Development",
    category: "mobile",
    description: "Personalized medical records app that lets users store and manage their health records in one place.",
    longDescription:
      "Merge is an mobile native app that allows users to securely log in and manage their health records from different healthcare providers in one place. The app helps users organize their health information, track medical records, and easily access their information when needed.",
    techStack: ["React Native", "Expo", "Node.js", "Express.js", "Axios", "PostgreSQL", "Sequelize", "Firebase"],
    imageUrl: "/projects/merge.svg",
    githubUrl: "https://github.com/sarakimpark/Merge",
  },
  {
  id: "6",
  title: "Twiddler",
  subtitle: "Web Development",
  category: "web",
  description: "Twitter-inspired social media feed for sharing posts, connecting with friends, and interacting with a dynamic feed",
  longDescription: "Twiddler is a Twitter-inspired social media app built with JavaScript and jQuery. The site includes a dynamic home feed, user profiles, friends lists, and interactive posts, with a focus on creating an engaging and intuitive user experience. I was responsible for designing the entire user interface and developing the feed functionality, including rendering posts, displaying timestamps, filtering posts by user, and allowing users to create and interact with tweets.",
  techStack: ["JavaScript", "jQuery", "HTML", "CSS"],
  imageUrl: "/projects/twiddler.svg",
  githubUrl: "https://github.com/sarakimpark/seip2210-twiddler",
},
];

export const experience: Experience[] = [
  {
    id: "1",
    company: "Chegg",
    role: "Software Engineer",
    period: "Apr 2023 - May 2025",
    location: "Remote",
    description: "Joined as a Software Engineer I and was promoted to Software Engineer II on the Commerce Web team. Following a company-wide layoff, I took time to focus on wedding planning after our venue was affected by the Pacific Palisades wildfire",
  },
  {
    id: "2",
    company: "Carrollton-Farmers Branch ISD",
    role: "High School Mathematics Teacher",
    period: "Aug 2019 - Jul 2022",
    location: "Carrollton, TX",
    description: "Taught high school mathematics during the COVID-19 pandemic, where building online curriculum for my students introduced me to programming and ultimately inspired me to pursue software engineering",
  },
  {
    id: "3",
    company: "Elite Prep",
    role: "SAT Instructor & Curriculum Writer",
    period: "Sep 2018 - Sep 2019",
    location: "Plano, TX",
    description: "Taught SAT mathematics and developed curriculum and instructional materials during my pre-med gap year",
  },
  {
    id: "4",
    company: "Highpoint Learning",
    role: "Freelance Software Engineer",
    period: "Aug 2026 - Present",
    location: "Los Angeles, CA",
    description: "Developing a centralized student management platform to address the business's operational needs, with features for managing enrollment, scheduling sessions, tracking prepaid hours, and monitoring tuition payments",
  },
];

export const education: Education[] = [
  {
    id: "1",
    institution: "UIW School of Osteopathic Medicine",
    degree: "Medical School Acceptance",
    period: "May 2023",
    note: "Accepted to medical school while beginning my career in software engineering",
  },
  {
    id: "2",
    institution: "Hack Reactor",
    degree: "Advanced Software Engineering",
    period: "Oct 2022 - Jan 2023",
    note: "Received a full $18,000 scholarship covering the entire program tuition",
  },
  {
    id: "3",
    institution: "The University of Texas at Austin",
    degree: "BSA in Biochemistry",
    period: "Aug 2015 - May 2018",
    note: "Pre-Med Track, with a Minor in Spanish and a Business Foundation Certificate",
  },
];

export const lifeMilestones: LifeMilestone[] = [
  {
    id: "1",
    milestone: "Wedding & Honeymoon",
    period: "Oct 2025 - Nov 2025",
    location: "Los Angeles, CA",
    description: "Got married and honeymooned to New Zealand, Tahiti, and Bora Bora",
  },
  {
    id: "2",
    milestone: "Wedding Content Creation",
    period: "August 2025",
    location: "Cleveland, OH",
    description: "Started wedding content creation as a creative side project, producing short-form recap videos for a wedding in Cleveland",
  },
  {
    id: "3",
    milestone: "Engagement & Move to LA",
    period: "Aug 2023",
    location: "Los Angeles, CA",
    description: "Got engaged and relocated to Los Angeles,beginning a new chapter and exploring the city's creative community",
  },
];

export const contactInfo = {
  location: "Los Angeles, CA",
  phone: "(469) 569-6591",
  email: "sara.kimpark1@gmail.com",
};

export const socialLinks: SocialLink[] = [
  { name: "Github", href: "https://github.com/sarakimpark", icon: "github" },
  { name: "LinkedIn", href: "https://linkedin.com/in/sarakimpark", icon: "linkedin" },
];

/** Experiences page: story-style timeline, oldest first */
export const storyIntro = "From reactants to products, problems to solutions, input to output.";

export const storyTimeline: StoryEntry[] = [
  {
    id: "ut-austin",
    category: "Education",
    period: "2015 — 2018",
    title: "BSA in Biochemistry",
    context: "The University of Texas at Austin",
    story:
      "What I loved most, especially in organic chemistry, were the pathways: many routes from the same starting reactants to a product, and the puzzle of finding the best one.",
  },
  {
    id: "post-bacc",
    category: "Education & Work",
    period: "2018 — 2019",
    title: "Post-Bacc Studies & SAT Instructor",
    context: "Elite Prep",
    story:
      "Took post-bacc science courses while teaching SAT math and building curriculum, and loved designing a plan that turns a goal into a result.",
  },
  {
    id: "teacher",
    category: "Work",
    period: "2019 — 2022",
    title: "High School Math Teacher",
    context: "Carrollton-Farmers Branch ISD",
    story:
      "Brought that love of problem-solving to the classroom: in math there are many ways to an answer, and I taught students to find the best one. When school moved online during the pandemic, I started building online curriculum and interactive tools, and realized I loved building as much as teaching.",
  },
  {
    id: "hack-reactor",
    category: "Education",
    period: "Oct 2022 — Jan 2023",
    title: "Advanced Software Engineering",
    context: "Hack Reactor",
    story:
      "Code turned out to be everything I loved in one place: many paths from input to output, and the challenge of finding the optimal one. That led me to Hack Reactor, where I earned a full scholarship.",
  },
  {
    id: "the-choice",
    category: "Milestone",
    period: "Spring 2023",
    title: "Chose code over medicine",
    context: "A turning point",
    story:
      "Two doors opened at once: an engineering offer from Chegg and an acceptance to medical school. I chose engineering and haven’t looked back.",
  },
  {
    id: "chegg",
    category: "Work",
    period: "Apr 2023 — May 2025",
    title: "Software Engineer II",
    context: "Chegg · Commerce Web",
    story:
      "Joined the Commerce Web team and earned a promotion to Software Engineer II, building the checkout and payment experiences students use to subscribe, until a 2025 company-wide restructuring eliminated my entire team.",
  },
  {
    id: "move-to-la",
    category: "Life",
    period: "Aug 2023",
    title: "Moved to Los Angeles",
    context: "Texas → Los Angeles",
    story: "Started a new chapter on the West Coast, while working remotely at Chegg.",
  },
  {
    id: "wedding-content",
    category: "Life",
    period: "Aug 2025",
    title: "Wedding Content Creation",
    context: "Cleveland, OH",
    story: "Started making short-form wedding recap videos as a creative side project.",
  },
  {
    id: "wedding",
    category: "Life",
    period: "Oct — Nov 2025",
    title: "Wedding & Honeymoon",
    context: "New Zealand · Tahiti · Bora Bora",
    story: "Got married in Los Angeles, then honeymooned across the South Pacific.",
  },
  {
    id: "highpoint",
    category: "Work",
    period: "Aug 2026 — Present",
    title: "Freelance Software Engineer",
    context: "Highpoint Learning",
    story:
      "Bringing teaching and engineering together: building a full-stack platform end-to-end for a local tutoring business, from enrollment and scheduling to tuition tracking.",
    current: true,
  },
];

// ============================================================================
// Configuration File for Sumit Bhardwaj Resume Website
// ============================================================================
// Professional resume website with forest theme

// Hero Section Configuration
export interface HeroConfig {
  subtitle: string;
  titleLine1: string;
  titleLine2: string;
  tagline: string;
  chocolateText: string;
  ctaText: string;
  heroImage: string;
  leafImages: [string, string];
}

export const heroConfig: HeroConfig = {
  subtitle: "B.Tech Computer Science & Engineering",
  titleLine1: "SUMIT",
  titleLine2: "BHARDWAJ",
  tagline: "AI Enthusiast · Software Developer · Tech Writer",
  chocolateText: "GLA University · Mathura, India",
  ctaText: "Download Resume",
  heroImage: "images/hero_profile.jpg",
  leafImages: ["images/leaf_1.png", "images/leaf_2.png"],
};

// Story Section Configuration - Education & Summary
export interface StoryStatConfig {
  value: string;
  label: string;
}

export interface StoryConfig {
  label: string;
  heading: string[];
  headingAccent: string;
  paragraphs: string[];
  stats: StoryStatConfig[];
  storyImage: string;
}

export const storyConfig: StoryConfig = {
  label: "About Me",
  heading: ["Passionate About"],
  headingAccent: "Technology & AI",
  paragraphs: [
    "Highly motivated B.Tech Computer Science and Engineering student at GLA University with a strong foundation in software development, machine learning, and data science.",
    "I possess a keen interest in Artificial Intelligence and technical writing, with a proven ability to follow strict, multi-step instructions. Skilled in identifying logical inconsistencies and verifying technical facts.",
    "Aiming to apply my analytical skills to improve AI model responses, ensuring they are accurate, safe, and helpful for users."
  ],
  stats: [
    { value: "2027", label: "Expected Graduation" },
    { value: "B.Tech", label: "CSE Degree" },
    { value: "GLA", label: "University" }
  ],
  storyImage: "images/story_bg.jpg",
};

// Product Section Configuration - Technical Skills
export interface ProductConfig {
  label: string;
  heading: string[];
  headingAccent: string;
  productTitle: string;
  description: string;
  features: string[];
  price: string;
  priceLabel: string;
  specs: string;
  specsLabel: string;
  ctaPrimary: string;
  ctaSecondary: string;
  productImage: string;
}

export const productConfig: ProductConfig = {
  label: "Technical Skills",
  heading: ["My"],
  headingAccent: "Expertise",
  productTitle: "Full Stack Developer & AI Specialist",
  description: "Proficient in multiple programming languages and frameworks with specialized knowledge in machine learning, AI engine development, and software quality assurance.",
  features: [
    "Python, Java, JavaScript, HTML, CSS",
    "Machine Learning Models & AI Development",
    "Data Labeling & Software QA",
    "MATLAB for Digital Image Processing",
    "Git/GitHub Version Control",
    "Technical Documentation"
  ],
  price: "AI+Software Development",
  priceLabel: "Focus Area",
  specs: "Web & Mobile",
  specsLabel: "Development",
  ctaPrimary: "View Projects",
  ctaSecondary: "Contact Me",
  productImage: "images/skills_visual.jpg",
};

// Explore Section Configuration - Projects
export interface HotspotConfig {
  id: string;
  x: number;
  y: number;
  title: string;
  description: string;
  iconType: "bird" | "pawprint" | "treepine" | "flower";
  image: string;
}

export interface ExploreConfig {
  label: string;
  heading: string[];
  headingAccent: string;
  description: string;
  hint: string;
  exploreImage: string;
  hotspots: HotspotConfig[];
}

export const exploreConfig: ExploreConfig = {
  label: "Projects",
  heading: ["Explore My"],
  headingAccent: "Work",
  description: "Click on the hotspots to explore my key projects and professional experiences in AI, software development, and technical writing.",
  hint: "Click the spots to explore projects",
  exploreImage: "images/explore_tech.jpg",
  hotspots: [
    {
      id: "adtech",
      x: 25,
      y: 35,
      title: "AI for AdTech",
      description: "Architected an AI-driven engine designed to transform static product photographs into dynamic, high-quality video advertisements. Implemented image processing techniques and generative AI models to automate creative workflows for digital marketing.",
      iconType: "bird",
      image: "images/project_adtech.png"
    },
    {
      id: "campus",
      x: 50,
      y: 60,
      title: "Campus Navigator",
      description: "Developed comprehensive project specifications for a campus navigation system to streamline room discovery for students and faculty. Utilized spatial logic and user experience principles to create an efficient organizational framework.",
      iconType: "treepine",
      image: "images/project_campus.png"
    },
    {
      id: "hackathon",
      x: 75,
      y: 40,
      title: "HackWithInfy",
      description: "Engaging in a competitive programming track focused on advanced problem-solving and algorithmic efficiency. Applying logical reasoning to debug complex code samples and optimize software performance.",
      iconType: "pawprint",
      image: "images/project_hackathon.png"
    },
    {
      id: "writing",
      x: 40,
      y: 75,
      title: "Technical Writing",
      description: "Actively practicing the evaluation of AI-generated content by checking for truthfulness and identifying hallucinations. Experienced in writing creative prompts to test the edge cases of large language models.",
      iconType: "flower",
      image: "images/project_writing.png"
    }
  ],
};

// Tasting Section Configuration - Experience & Training
export interface TastingCardConfig {
  iconType: "eye" | "wind" | "sparkles";
  title: string;
  description: string;
  notes: string[];
}

export interface FlavorBarConfig {
  label: string;
  value: number;
  color: string;
}

export interface TastingConfig {
  label: string;
  heading: string[];
  headingAccent: string;
  description: string;
  tastingCards: TastingCardConfig[];
  flavorWheel: {
    title: string;
    description: string;
    tags: string[];
    bars: FlavorBarConfig[];
  };
}

export const tastingConfig: TastingConfig = {
  label: "Experience",
  heading: ["Professional"],
  headingAccent: "Journey",
  description: "My experience spans competitive programming, AI training, and technical writing with a focus on delivering high-quality, accurate results.",
  tastingCards: [
    {
      iconType: "eye",
      title: "HackWithInfy Readiness",
      description: "Competitive programming track with advanced problem-solving focus",
      notes: ["Algorithm Optimization", "Code Debugging", "Performance Tuning"]
    },
    {
      iconType: "wind",
      title: "AI Training Focus",
      description: "Evaluating AI-generated content for accuracy and safety",
      notes: ["Content Verification", "Hallucination Detection", "Prompt Engineering"]
    },
    {
      iconType: "sparkles",
      title: "Technical Writing",
      description: "Creating clear, concise technical documentation",
      notes: ["Documentation", "Fact Checking", "Quality Assurance"]
    }
  ],
  flavorWheel: {
    title: "Skill Proficiency",
    description: "My expertise across different technical domains",
    tags: ["Python", "Java", "ML", "AI", "Data Science", "Web Dev"],
    bars: [
      { label: "Programming", value: 90, color: "#C9A227" },
      { label: "Machine Learning", value: 85, color: "#8FBC8F" },
      { label: "Technical Writing", value: 88, color: "#C9A227" },
      { label: "Problem Solving", value: 92, color: "#8FBC8F" }
    ]
  },
};

// Footer Section Configuration - Contact Info
export interface SocialLinkConfig {
  platform: "instagram" | "facebook" | "twitter";
  href: string;
}

export interface NavLinkConfig {
  label: string;
  href: string;
}

export interface PolicyLinkConfig {
  label: string;
  href: string;
}

export interface FooterConfig {
  brandName: string;
  brandTagline: string;
  brandDescription: string;
  socialLinks: SocialLinkConfig[];
  navSectionTitle: string;
  navLinks: NavLinkConfig[];
  contactSectionTitle: string;
  contactAddress: string;
  contactPhone: string;
  contactEmail: string;
  newsletterTitle: string;
  newsletterDescription: string;
  newsletterPlaceholder: string;
  newsletterButton: string;
  copyright: string;
  policyLinks: PolicyLinkConfig[];
}

export const footerConfig: FooterConfig = {
  brandName: "SUMIT BHARDWAJ",
  brandTagline: "Software Developer & AI Enthusiast",
  brandDescription: "B.Tech CSE student passionate about AI, machine learning, and creating innovative software solutions.",
  socialLinks: [
    { platform: "instagram", href: "#" },
    { platform: "facebook", href: "#" },
    { platform: "twitter", href: "#" }
  ],
  navSectionTitle: "Quick Links",
  navLinks: [
    { label: "About", href: "#story" },
    { label: "Skills", href: "#product" },
    { label: "Projects", href: "#explore" },
    { label: "Experience", href: "#tasting" }
  ],
  contactSectionTitle: "Contact Me",
  contactAddress: "GLA University\nMathura, Uttar Pradesh\nIndia",
  contactPhone: "7055735214",
  contactEmail: "sumitbhardwaj2227@gmail.com",
  newsletterTitle: "Get In Touch",
  newsletterDescription: "Feel free to reach out for collaborations or opportunities",
  newsletterPlaceholder: "Your email address rember This is temp not reab not any functionality",
  newsletterButton: "Send Message  ",
  copyright: "© 2025 Sumit Bhardwaj. All rights reserved.",
  policyLinks: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sumit-bhardwaj-121159294/" }
  ],
};

// Site Metadata
export interface SiteConfig {
  title: string;
  description: string;
  language: string;
}

export const siteConfig: SiteConfig = {
  title: "Sumit Bhardwaj - Resume",
  description: "Professional resume of Sumit Bhardwaj - B.Tech CSE student, AI enthusiast, and software developer",
  language: "en",
};

import { Skill, SocialLink, PersonalInfo } from '../types';

export const skills: Skill[] = [
  {
    id: 1,
    name: "React",
    level: "Advanced",
    description: "Building modern web applications with React hooks and context API"
  },
  {
    id: 2,
    name: "TypeScript",
    level: "Advanced",
    description: "Type-safe development with TypeScript interfaces and types"
  },
  {
    id: 3,
    name: "Node.js",
    level: "Intermediate",
    description: "Backend development with Express and RESTful APIs"
  },
  {
    id: 4,
    name: "HTML/CSS",
    level: "Advanced",
    description: "Responsive designs with Flexbox, Grid, and modern CSS"
  },
  {
    id: 5,
    name: "Python",
    level: "Intermediate",
    description: "Data processing and automation scripts"
  },
  {
    id: 6,
    name: "Git/GitHub",
    level: "Advanced",
    description: "Version control and collaborative development"
  }
];

export const socialLinks: SocialLink[] = [
  {
    id: 1,
    platform: "GitHub",
    url: "https://github.com/UBSITBasilioAsher",
    icon: "💻"
  },
  {
    id: 2,
    platform: "LinkedIn",
    url: "https://linkedin.com/in/yourusername",
    icon: "🔗"
  },
  {
    id: 3,
    platform: "Twitter",
    url: "https://twitter.com/yourusername",
    icon: "🐦"
  }
];

export const personalInfo: PersonalInfo = {
  name: "John Doe",
  title: "Full Stack Developer",
  bio: "Passionate developer with expertise in modern web technologies. I love creating elegant solutions to complex problems and continuously learning new technologies.",
  contact: {
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    location: "New York, NY"
  },
  socialLinks: socialLinks
};
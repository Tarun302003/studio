export interface Portfolio {
  profile: Profile;
  about: string;
  skills: Skill[];
  projects: Project[];
  experience: Experience[];
  contact: Contact;
}

export interface Profile {
  name: string;
  title: string;
  photoUrl: string;
}

export interface Skill {
  id: string;
  name: string;
  proficiency: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  link: string;
}

export interface Experience {
  id: string;
  company: string;
  title: string;
  dates: string;
  responsibilities: string;
}

export interface Contact {
  email: string;
  linkedin: string;
  github: string;
  twitter: string;
}

export const DEFAULT_PORTFOLIO: Portfolio = {
  profile: {
    name: "Your Name",
    title: "Your Professional Title",
    photoUrl: "https://picsum.photos/seed/1/200/200",
  },
  about: "A brief and engaging biography about yourself. Talk about your passion, your skills, and what makes you a unique professional. Keep it professional but personal.",
  skills: [
    { id: "1", name: "React", proficiency: 90 },
    { id: "2", name: "Next.js", proficiency: 85 },
    { id: "3", name: "TypeScript", proficiency: 95 },
  ],
  projects: [
    {
      id: "1",
      title: "Project One",
      description: "An overview of a key project. Describe the problem it solves, your role, and the outcomes. Highlight the technologies used and the skills you demonstrated.",
      technologies: ["Next.js", "Tailwind CSS", "Firebase"],
      link: "https://github.com",
    },
  ],
  experience: [
    {
      id: "1",
      company: "Tech Company Inc.",
      title: "Senior Developer",
      dates: "Jan 2020 - Present",
      responsibilities: "- Led the development of a major feature.\n- Mentored junior developers.\n- Improved app performance by 20%.",
    },
  ],
  contact: {
    email: "your.email@example.com",
    linkedin: "https://linkedin.com/in/yourprofile",
    github: "https://github.com/yourprofile",
    twitter: "https://twitter.com/yourprofile",
  },
};

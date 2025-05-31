export type SectionType = "profile" | "summary" | "experience" | "education" | "skills" | "projects" | "custom";

export interface ResumeEntry {
  id: string;
  title?: string; 
  subtitle?: string; 
  location?: string;
  startDate?: string;
  endDate?: string; 
  description?: string; 
  details?: Record<string, any>;
}

export interface ResumeSection {
  id: string;
  title: string;
  type: SectionType;
  entries: ResumeEntry[];
  content?: string; 
}

export interface ProfileData {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  linkedin: string;
  website: string;
  address: string;
}

export interface ResumeData {
  profile: ProfileData;
  sections: ResumeSection[];
  templateId: string; 
  metadata: {
    title: string;
  };
}

export const initialProfileData: ProfileData = {
  id: 'profile',
  fullName: 'Your Name',
  email: 'youremail@example.com',
  phone: '(123) 456-7890',
  linkedin: 'linkedin.com/in/yourprofile',
  website: 'yourportfolio.com',
  address: 'Your City, State',
};

export const initialSectionsData: ResumeSection[] = [
  {
    id: 'summary',
    title: 'Summary',
    type: 'summary',
    content: 'A brief overview of your career goals and qualifications.',
    entries: [],
  },
  {
    id: 'experience',
    title: 'Experience',
    type: 'experience',
    entries: [
      { 
        id: 'exp1', 
        title: 'Job Title', 
        subtitle: 'Company Name', 
        location: 'City, State', 
        startDate: 'Month Year', 
        endDate: 'Month Year', 
        description: '• Accomplishment 1\n• Accomplishment 2' 
      },
    ],
  },
  {
    id: 'education',
    title: 'Education',
    type: 'education',
    entries: [
      { 
        id: 'edu1', 
        title: 'Degree Name', 
        subtitle: 'University Name', 
        location: 'City, State', 
        startDate: 'Month Year', 
        endDate: 'Month Year', 
        description: 'Relevant coursework or honors.' 
      },
    ],
  },
  {
    id: 'skills',
    title: 'Skills',
    type: 'skills',
    entries: [
      { id: 'skill1', title: 'Skill 1', description: 'Brief description or proficiency level' },
      { id: 'skill2', title: 'Skill 2' },
    ],
  },
];

export const initialResumeData: ResumeData = {
  profile: initialProfileData,
  sections: initialSectionsData,
  templateId: 'default',
  metadata: {
    title: 'My Resume',
  },
};

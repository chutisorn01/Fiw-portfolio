export type Language = 'th' | 'en';

export function normalizeLang(raw?: string): Language {
  return raw === 'en' ? 'en' : 'th';
}

export function pickLocalized(
  lang: Language,
  thValue?: string | null,
  enValue?: string | null,
): string {
  const primary = lang === 'th' ? thValue : enValue;
  const fallback = lang === 'th' ? enValue : thValue;
  return (primary && primary.trim()) || (fallback && fallback.trim()) || '';
}

export const UI_TEXT: Record<
  Language,
  {
    nav: {
      home: string;
      about: string;
      projects: string;
      skills: string;
      experience: string;
      contact: string;
    };
    hero: {
      eyebrow: string;
      headline: string;
      subtitle: string;
      viewProjects: string;
      contactMe: string;
    };
    sections: {
      featuredProjects: string;
      viewAllProjects: string;
      skillsOverview: string;
      experienceOverview: string;
      contactCtaTitle: string;
      contactCtaSubtitle: string;
    };
    projects: {
      title: string;
      subtitle: string;
      searchPlaceholder: string;
      allCategories: string;
      allTechnologies: string;
      viewDetails: string;
      noProjects: string;
      liveWebsite: string;
      githubRepo: string;
      overview: string;
      problem: string;
      objectives: string;
      solution: string;
      keyFeatures: string;
      responsibilities: string;
      techStack: string;
      gallery: string;
      relatedProjects: string;
      backToProjects: string;
    };
    contact: {
      title: string;
      subtitle: string;
      name: string;
      email: string;
      subject: string;
      message: string;
      submit: string;
      submitting: string;
      success: string;
    };
    common: {
      loading: string;
      error: string;
      retry: string;
      present: string;
    };
  }
> = {
  th: {
    nav: {
      home: 'หน้าแรก',
      about: 'เกี่ยวกับ',
      projects: 'ผลงาน',
      skills: 'ทักษะ',
      experience: 'ประสบการณ์',
      contact: 'ติดต่อ',
    },
    hero: {
      eyebrow: 'Personal Developer Portfolio',
      headline: 'Transforming Ideas Into Digital Solutions.',
      subtitle:
        'ออกแบบและพัฒนาซอฟต์แวร์ เว็บแอปพลิเคชัน และระบบดิจิทัล เพื่อเปลี่ยนปัญหาให้กลายเป็นโซลูชันที่ใช้งานได้จริง',
      viewProjects: 'ดูผลงานทั้งหมด',
      contactMe: 'ติดต่อพูดคุย',
    },
    sections: {
      featuredProjects: 'ผลงานเด่น',
      viewAllProjects: 'ดูผลงานทั้งหมด',
      skillsOverview: 'ความเชี่ยวชาญหลัก',
      experienceOverview: 'ประสบการณ์',
      contactCtaTitle: 'มีไอเดียหรือโปรเจกต์ที่อยากร่วมพัฒนา?',
      contactCtaSubtitle:
        'พร้อมพูดคุยและออกแบบโซลูชันซอฟต์แวร์ที่เหมาะกับความต้องการของคุณ',
    },
    projects: {
      title: 'ผลงานทั้งหมด',
      subtitle: 'รวบรวมซอฟต์แวร์ เว็บแอปพลิเคชัน และระบบที่พัฒนาจริง',
      searchPlaceholder: 'ค้นหาผลงาน...',
      allCategories: 'ทุกหมวดหมู่',
      allTechnologies: 'ทุกเทคโนโลยี',
      viewDetails: 'ดูรายละเอียด',
      noProjects: 'ยังไม่มีผลงานที่เผยแพร่ในหมวดหมู่นี้',
      liveWebsite: 'เข้าชมเว็บไซต์จริง',
      githubRepo: 'GitHub Repository',
      overview: 'ภาพรวมโครงการ',
      problem: 'ปัญหาและความท้าทาย',
      objectives: 'วัตถุประสงค์',
      solution: 'แนวทางแก้ไขและสถาปัตยกรรม',
      keyFeatures: 'ฟีเจอร์หลัก',
      responsibilities: 'บทบาทและความรับผิดชอบ',
      techStack: 'เทคโนโลยีที่ใช้',
      gallery: 'ภาพหน้าจอระบบ',
      relatedProjects: 'ผลงานที่เกี่ยวข้อง',
      backToProjects: 'กลับไปหน้าผลงาน',
    },
    contact: {
      title: 'ติดต่อ',
      subtitle: 'ส่งข้อความสอบถามเกี่ยวกับงาน พัฒนาซอฟต์แวร์ หรือขอข้อมูลเพิ่มเติม',
      name: 'ชื่อ-นามสกุล',
      email: 'อีเมล',
      subject: 'หัวข้อ',
      message: 'ข้อความ',
      submit: 'ส่งข้อความ',
      submitting: 'กำลังส่งข้อความ...',
      success: 'ส่งข้อความเรียบร้อยแล้ว ขอบคุณที่ติดต่อเข้ามาครับ',
    },
    common: {
      loading: 'กำลังโหลดข้อมูล...',
      error: 'ไม่สามารถโหลดข้อมูลได้ในขณะนี้',
      retry: 'ลองใหม่อีกครั้ง',
      present: 'ปัจจุบัน',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      skills: 'Skills',
      experience: 'Experience',
      contact: 'Contact',
    },
    hero: {
      eyebrow: 'Personal Developer Portfolio',
      headline: 'Transforming Ideas Into Digital Solutions.',
      subtitle:
        'Designing and building software, web applications, and digital systems to turn real-world problems into practical solutions.',
      viewProjects: 'View My Projects',
      contactMe: 'Contact Me',
    },
    sections: {
      featuredProjects: 'Featured Projects',
      viewAllProjects: 'View All Projects',
      skillsOverview: 'Core Capabilities',
      experienceOverview: 'Experience',
      contactCtaTitle: 'Have an idea or project in mind?',
      contactCtaSubtitle:
        'Let’s discuss and architect a software solution tailored to your needs.',
    },
    projects: {
      title: 'Projects',
      subtitle: 'A collection of software, web applications, and production systems.',
      searchPlaceholder: 'Search projects...',
      allCategories: 'All Categories',
      allTechnologies: 'All Technologies',
      viewDetails: 'View Details',
      noProjects: 'No published projects found for the selected criteria.',
      liveWebsite: 'Visit Live Website',
      githubRepo: 'GitHub Repository',
      overview: 'Project Overview',
      problem: 'Problem Statement',
      objectives: 'Project Objectives',
      solution: 'Solution',
      keyFeatures: 'Key Features',
      responsibilities: 'My Responsibilities',
      techStack: 'Technology Stack',
      gallery: 'Project Gallery',
      relatedProjects: 'Related Projects',
      backToProjects: 'Back to Projects',
    },
    contact: {
      title: 'Contact',
      subtitle: 'Send a message for inquiries, collaborations, or project discussions.',
      name: 'Name',
      email: 'Email',
      subject: 'Subject',
      message: 'Message',
      submit: 'Send Message',
      submitting: 'Sending...',
      success: 'Message sent successfully. Thank you for reaching out!',
    },
    common: {
      loading: 'Loading...',
      error: 'Unable to load data right now.',
      retry: 'Try again',
      present: 'Present',
    },
  },
};


export type ProjectStatus = 'IN_PROGRESS' | 'COMPLETED' | 'ARCHIVED';

export interface MediaItem {
  id: string;
  storageKey: string;
  originalName: string;
  altTextTh: string | null;
  altTextEn: string | null;
}

export interface Profile {
  id: string;
  fullNameTh: string;
  fullNameEn: string;
  titleTh: string;
  titleEn: string;
  bioTh: string;
  bioEn: string;
  profileImage: MediaItem | null;
  email: string;
  phone: string | null;
  location: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  facebookUrl: string | null;
  resumeUrl: string | null;
}

export interface Category {
  id: string;
  nameTh: string;
  nameEn: string;
  slug: string;
}

export interface Technology {
  id: string;
  name: string;
  slug: string;
  category: string | null;
  websiteUrl: string | null;
}

export interface ProjectFeature {
  id: string;
  titleTh: string;
  titleEn: string;
  descriptionTh: string | null;
  descriptionEn: string | null;
}

export interface ProjectGalleryItem {
  id: string;
  media: MediaItem;
  captionTh: string | null;
  captionEn: string | null;
}

export interface Project {
  id: string;
  nameTh: string;
  nameEn: string;
  slug: string;
  shortDescriptionTh: string;
  shortDescriptionEn: string;
  overviewTh: string | null;
  overviewEn: string | null;
  problemTh: string | null;
  problemEn: string | null;
  solutionTh: string | null;
  solutionEn: string | null;
  objectivesTh: string | null;
  objectivesEn: string | null;
  responsibilitiesTh: string | null;
  responsibilitiesEn: string | null;
  coverImage: MediaItem | null;
  category: Category;
  liveUrl: string | null;
  githubUrl: string | null;
  status: ProjectStatus;
  isFeatured: boolean;
  features: ProjectFeature[];
  gallery: ProjectGalleryItem[];
  technologies: Array<{ technology: Technology }>;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  proficiency: number | null;
}

export interface Experience {
  id: string;
  positionTh: string;
  positionEn: string;
  organization: string;
  descriptionTh: string | null;
  descriptionEn: string | null;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
}

export interface Education {
  id: string;
  institution: string;
  degreeTh: string;
  degreeEn: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string | null;
  descriptionTh: string | null;
  descriptionEn: string | null;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}


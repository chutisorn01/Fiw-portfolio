export type UserRole = 'SUPER_ADMIN' | 'ADMIN' | 'EDITOR';
export type ProjectStatus = 'IN_PROGRESS' | 'COMPLETED' | 'ARCHIVED';
export type ProjectVisibility = 'DRAFT' | 'PUBLISHED';
export type MessageStatus = 'UNREAD' | 'READ' | 'ARCHIVED';

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  lastLoginAt: string | null;
  createdAt: string;
}

export interface MediaItem {
  id: string;
  fileName: string;
  originalName: string;
  mimeType: string;
  fileSize: number;
  storageKey: string;
  altTextTh: string | null;
  altTextEn: string | null;
  createdAt: string;
  _count?: {
    profiles: number;
    coverProjects: number;
    galleryProjects: number;
  };
}

export interface Profile {
  id: string;
  fullNameTh: string;
  fullNameEn: string;
  titleTh: string;
  titleEn: string;
  bioTh: string;
  bioEn: string;
  profileImageId: string | null;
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
  descriptionTh: string | null;
  descriptionEn: string | null;
  icon: string | null;
  sortOrder: number;
  _count?: { projects: number };
}

export interface Technology {
  id: string;
  name: string;
  slug: string;
  icon: string | null;
  websiteUrl: string | null;
  category: string | null;
}

export interface ProjectFeature {
  id?: string;
  titleTh: string;
  titleEn: string;
  descriptionTh?: string | null;
  descriptionEn?: string | null;
  sortOrder?: number;
}

export interface ProjectGalleryItem {
  id?: string;
  mediaId: string;
  media?: MediaItem;
  captionTh?: string | null;
  captionEn?: string | null;
  sortOrder?: number;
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
  coverImageId: string | null;
  coverImage: MediaItem | null;
  categoryId: string;
  category: Category;
  liveUrl: string | null;
  githubUrl: string | null;
  status: ProjectStatus;
  visibility: ProjectVisibility;
  isFeatured: boolean;
  sortOrder: number;
  publishedAt: string | null;
  updatedAt: string;
  features: ProjectFeature[];
  gallery: ProjectGalleryItem[];
  technologies: Array<{ technology: Technology }>;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  proficiency: number | null;
  sortOrder: number;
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
  sortOrder: number;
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

export interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: MessageStatus;
  createdAt: string;
}

export interface DashboardSummary {
  stats: {
    totalProjects: number;
    publishedProjects: number;
    draftProjects: number;
    categoriesCount: number;
    technologiesCount: number;
    totalMessages: number;
    unreadMessages: number;
  };
  recentProjects: Array<{
    id: string;
    nameTh: string;
    nameEn: string;
    slug: string;
    status: ProjectStatus;
    visibility: ProjectVisibility;
    isFeatured: boolean;
    updatedAt: string;
  }>;
  recentMessages: Array<{
    id: string;
    name: string;
    email: string;
    subject: string;
    status: MessageStatus;
    createdAt: string;
  }>;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}


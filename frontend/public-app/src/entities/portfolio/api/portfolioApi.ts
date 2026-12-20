import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/shared/api/axios';
import { ApiResponse } from '@/shared/types/api';
import {
  Category,
  Education,
  Experience,
  PaginationMeta,
  Profile,
  Project,
  Skill,
  Technology,
} from '@/shared/types/models';

export const portfolioKeys = {
  profile: ['profile'] as const,
  categories: ['categories'] as const,
  technologies: ['technologies'] as const,
  skills: ['skills'] as const,
  experiences: ['experiences'] as const,
  education: ['education'] as const,
  projects: (params: Record<string, unknown>) => ['projects', params] as const,
  projectDetail: (slug: string) => ['project', slug] as const,
};

export function useProfileQuery() {
  return useQuery({
    queryKey: portfolioKeys.profile,
    queryFn: async () => {
      const res = await apiClient.get<ApiResponse<Profile>>('/profile');
      return res.data.data;
    },
  });
}

export function useCategoriesQuery() {
  return useQuery({
    queryKey: portfolioKeys.categories,
    queryFn: async () => {
      const res = await apiClient.get<ApiResponse<Category[]>>('/categories');
      return res.data.data;
    },
  });
}

export function useTechnologiesQuery() {
  return useQuery({
    queryKey: portfolioKeys.technologies,
    queryFn: async () => {
      const res =
        await apiClient.get<ApiResponse<Technology[]>>('/technologies');
      return res.data.data;
    },
  });
}

export function useProjectsQuery(params: {
  q?: string;
  categorySlug?: string;
  technologySlug?: string;
  featured?: boolean;
  page?: number;
  limit?: number;
}) {
  return useQuery({
    queryKey: portfolioKeys.projects(params),
    queryFn: async () => {
      const res = await apiClient.get<
        ApiResponse<Project[]> & { meta: PaginationMeta }
      >('/projects', { params });
      return {
        items: res.data.data,
        meta: res.data.meta,
      };
    },
  });
}

export function useProjectDetailQuery(slug: string) {
  return useQuery({
    queryKey: portfolioKeys.projectDetail(slug),
    queryFn: async () => {
      const res = await apiClient.get<
        ApiResponse<{ project: Project; relatedProjects: Project[] }>
      >(`/projects/${slug}`);
      return res.data.data;
    },
    enabled: Boolean(slug),
  });
}

export function useSkillsQuery() {
  return useQuery({
    queryKey: portfolioKeys.skills,
    queryFn: async () => {
      const res = await apiClient.get<ApiResponse<Skill[]>>('/skills');
      return res.data.data;
    },
  });
}

export function useExperiencesQuery() {
  return useQuery({
    queryKey: portfolioKeys.experiences,
    queryFn: async () => {
      const res =
        await apiClient.get<ApiResponse<Experience[]>>('/experiences');
      return res.data.data;
    },
  });
}

export function useEducationQuery() {
  return useQuery({
    queryKey: portfolioKeys.education,
    queryFn: async () => {
      const res = await apiClient.get<ApiResponse<Education[]>>('/education');
      return res.data.data;
    },
  });
}


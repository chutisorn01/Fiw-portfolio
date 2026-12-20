import { FormEvent, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Eye,
  EyeOff,
  Pencil,
  Plus,
  Search,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { apiClient } from '@/shared/api/axios';
import { ApiResponse } from '@/shared/types/api';
import {
  Category,
  MediaItem,
  PaginationMeta,
  Project,
  ProjectFeature,
  ProjectStatus,
  ProjectVisibility,
  Technology,
} from '@/shared/types/models';
import { ConfirmDialog } from '@/shared/ui/ConfirmDialog';
import { CustomSelect } from '@/shared/ui/CustomSelect';
import {
  FieldLabel,
  TextArea,
  TextInput,
} from '@/shared/ui/Field';
import {
  EmptyState,
  ErrorState,
  FeedbackBanner,
  LoadingState,
} from '@/shared/ui/States';

interface ProjectFormState {
  nameTh: string;
  nameEn: string;
  slug: string;
  shortDescriptionTh: string;
  shortDescriptionEn: string;
  overviewTh: string;
  overviewEn: string;
  problemTh: string;
  problemEn: string;
  solutionTh: string;
  solutionEn: string;
  objectivesTh: string;
  objectivesEn: string;
  responsibilitiesTh: string;
  responsibilitiesEn: string;
  categoryId: string;
  coverImageId: string;
  liveUrl: string;
  githubUrl: string;
  status: ProjectStatus;
  visibility: ProjectVisibility;
  isFeatured: boolean;
  sortOrder: number;
  technologyIds: string[];
  features: ProjectFeature[];
}

const EMPTY_FORM: ProjectFormState = {
  nameTh: '',
  nameEn: '',
  slug: '',
  shortDescriptionTh: '',
  shortDescriptionEn: '',
  overviewTh: '',
  overviewEn: '',
  problemTh: '',
  problemEn: '',
  solutionTh: '',
  solutionEn: '',
  objectivesTh: '',
  objectivesEn: '',
  responsibilitiesTh: '',
  responsibilitiesEn: '',
  categoryId: '',
  coverImageId: '',
  liveUrl: '',
  githubUrl: '',
  status: 'COMPLETED',
  visibility: 'DRAFT',
  isFeatured: false,
  sortOrder: 0,
  technologyIds: [],
  features: [],
};

export function ProjectsPage() {
  const qc = useQueryClient();
  const [search, setSearch] = useState('');
  const [visibilityFilter, setVisibilityFilter] = useState<string>('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProjectFormState>(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState<Project | null>(null);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const projectsQuery = useQuery({
    queryKey: ['admin', 'projects', search, visibilityFilter],
    queryFn: async () => {
      const res = await apiClient.get<
        ApiResponse<Project[]> & { meta: PaginationMeta }
      >('/admin/projects', {
        params: {
          limit: 50,
          ...(search ? { q: search } : {}),
          ...(visibilityFilter ? { visibility: visibilityFilter } : {}),
        },
      });
      return res.data.data;
    },
  });

  const categoriesQuery = useQuery({
    queryKey: ['admin', 'categories'],
    queryFn: async () => {
      const res =
        await apiClient.get<ApiResponse<Category[]>>('/admin/categories');
      return res.data.data;
    },
  });

  const technologiesQuery = useQuery({
    queryKey: ['admin', 'technologies'],
    queryFn: async () => {
      const res = await apiClient.get<ApiResponse<Technology[]>>(
        '/admin/technologies',
      );
      return res.data.data;
    },
  });

  const mediaQuery = useQuery({
    queryKey: ['admin', 'media', ''],
    queryFn: async () => {
      const res = await apiClient.get<ApiResponse<MediaItem[]>>('/admin/media');
      return res.data.data;
    },
  });

  const saveMutation = useMutation({
    mutationFn: async () => {
      const payload = {
        ...form,
        coverImageId: form.coverImageId || null,
        liveUrl: form.liveUrl || null,
        githubUrl: form.githubUrl || null,
        features: form.features.map((f, idx) => ({
          titleTh: f.titleTh,
          titleEn: f.titleEn,
          descriptionTh: f.descriptionTh ?? '',
          descriptionEn: f.descriptionEn ?? '',
          sortOrder: idx,
        })),
      };
      if (editingId) {
        await apiClient.patch(`/admin/projects/${editingId}`, payload);
      } else {
        await apiClient.post('/admin/projects', payload);
      }
    },
    onSuccess: () => {
      setModalOpen(false);
      setEditingId(null);
      setForm(EMPTY_FORM);
      setFeedback({
        type: 'success',
        message: editingId ? 'อัปเดตโปรเจกต์เรียบร้อย' : 'สร้างโปรเจกต์เรียบร้อย',
      });
      void qc.invalidateQueries({ queryKey: ['admin', 'projects'] });
      void qc.invalidateQueries({ queryKey: ['admin', 'dashboard'] });
    },
    onError: (err) => {
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'บันทึกไม่สำเร็จ',
      });
    },
  });

  const publishMutation = useMutation({
    mutationFn: async (project: Project) => {
      const nextVisibility: ProjectVisibility =
        project.visibility === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED';
      await apiClient.patch(`/admin/projects/${project.id}/publish`, {
        visibility: nextVisibility,
      });
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['admin', 'projects'] });
      void qc.invalidateQueries({ queryKey: ['admin', 'dashboard'] });
    },
  });

  const featureMutation = useMutation({
    mutationFn: async (project: Project) => {
      await apiClient.patch(`/admin/projects/${project.id}/feature`, {
        isFeatured: !project.isFeatured,
      });
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['admin', 'projects'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiClient.delete(`/admin/projects/${id}`);
    },
    onSuccess: () => {
      setDeleteTarget(null);
      setFeedback({ type: 'success', message: 'ลบโปรเจกต์เรียบร้อย' });
      void qc.invalidateQueries({ queryKey: ['admin', 'projects'] });
      void qc.invalidateQueries({ queryKey: ['admin', 'dashboard'] });
    },
    onError: (err) => {
      setDeleteTarget(null);
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'ลบไม่สำเร็จ',
      });
    },
  });

  const openCreate = () => {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      categoryId: categoriesQuery.data?.[0]?.id ?? '',
    });
    setModalOpen(true);
  };

  const openEdit = (p: Project) => {
    setEditingId(p.id);
    setForm({
      nameTh: p.nameTh,
      nameEn: p.nameEn,
      slug: p.slug,
      shortDescriptionTh: p.shortDescriptionTh,
      shortDescriptionEn: p.shortDescriptionEn,
      overviewTh: p.overviewTh ?? '',
      overviewEn: p.overviewEn ?? '',
      problemTh: p.problemTh ?? '',
      problemEn: p.problemEn ?? '',
      solutionTh: p.solutionTh ?? '',
      solutionEn: p.solutionEn ?? '',
      objectivesTh: p.objectivesTh ?? '',
      objectivesEn: p.objectivesEn ?? '',
      responsibilitiesTh: p.responsibilitiesTh ?? '',
      responsibilitiesEn: p.responsibilitiesEn ?? '',
      categoryId: p.categoryId,
      coverImageId: p.coverImageId ?? '',
      liveUrl: p.liveUrl ?? '',
      githubUrl: p.githubUrl ?? '',
      status: p.status,
      visibility: p.visibility,
      isFeatured: p.isFeatured,
      sortOrder: p.sortOrder,
      technologyIds: p.technologies.map((t) => t.technology.id),
      features: p.features ?? [],
    });
    setModalOpen(true);
  };

  const toggleTech = (techId: string) => {
    setForm((prev) => ({
      ...prev,
      technologyIds: prev.technologyIds.includes(techId)
        ? prev.technologyIds.filter((id) => id !== techId)
        : [...prev.technologyIds, techId],
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    saveMutation.mutate();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Projects</h1>
          <p className="text-sm text-text-secondary mt-1">
            จัดการผลงาน เผยแพร่ ตั้งค่า Featured และรายละเอียด TH/EN
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-accent text-white text-sm font-medium hover:opacity-95"
        >
          <Plus className="w-4 h-4" />
          <span>สร้างโปรเจกต์ใหม่</span>
        </button>
      </div>

      {feedback && (
        <FeedbackBanner type={feedback.type} message={feedback.message} />
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-text-secondary absolute left-3.5 top-1/2 -translate-y-1/2" />
          <TextInput
            placeholder="ค้นหาชื่อโปรเจกต์..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <CustomSelect
          value={visibilityFilter}
          onChange={setVisibilityFilter}
          options={[
            { value: '', label: 'ทุกสถานะ' },
            { value: 'PUBLISHED', label: 'Published' },
            { value: 'DRAFT', label: 'Draft' },
          ]}
          className="sm:w-44"
        />
      </div>

      {projectsQuery.isLoading ? (
        <LoadingState />
      ) : projectsQuery.isError ? (
        <ErrorState
          message={
            projectsQuery.error instanceof Error
              ? projectsQuery.error.message
              : 'โหลดโปรเจกต์ไม่สำเร็จ'
          }
          onRetry={() => void projectsQuery.refetch()}
        />
      ) : !projectsQuery.data || projectsQuery.data.length === 0 ? (
        <EmptyState title="ไม่พบโปรเจกต์" />
      ) : (
        <div className="rounded-2xl border border-border-subtle bg-bg-primary overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-bg-secondary/60 text-xs text-text-secondary border-b border-border-subtle">
                <tr>
                  <th className="px-4 py-3 font-medium">Project</th>
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 font-medium">Visibility</th>
                  <th className="px-4 py-3 font-medium">Featured</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {projectsQuery.data.map((project) => (
                  <tr key={project.id}>
                    <td className="px-4 py-3">
                      <p className="font-medium">{project.nameEn}</p>
                      <p className="text-xs text-text-secondary font-mono">
                        /{project.slug}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-text-secondary">
                      {project.category?.nameEn ?? '-'}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => publishMutation.mutate(project)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                          project.visibility === 'PUBLISHED'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {project.visibility === 'PUBLISHED' ? (
                          <Eye className="w-3 h-3" />
                        ) : (
                          <EyeOff className="w-3 h-3" />
                        )}
                        <span>{project.visibility}</span>
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => featureMutation.mutate(project)}
                        className={`p-1.5 rounded-lg border ${
                          project.isFeatured
                            ? 'border-amber-300 bg-amber-50 text-amber-600'
                            : 'border-border-subtle text-text-secondary hover:bg-bg-secondary'
                        }`}
                        aria-label="Toggle featured"
                      >
                        <Star className="w-3.5 h-3.5" />
                      </button>
                    </td>
                    <td className="px-4 py-3 text-right space-x-2">
                      <button
                        type="button"
                        onClick={() => openEdit(project)}
                        className="p-1.5 rounded-lg border border-border-subtle hover:bg-bg-secondary"
                        aria-label="Edit"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(project)}
                        className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                        aria-label="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Create/Edit Project Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 overflow-y-auto">
          <div className="w-full max-w-4xl rounded-2xl border border-border-subtle bg-bg-primary shadow-xl max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 border-b border-border-subtle flex items-center justify-between">
              <h2 className="text-base font-semibold">
                {editingId ? 'แก้ไขโปรเจกต์' : 'สร้างโปรเจกต์ใหม่'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-bg-secondary"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="p-6 space-y-5 overflow-y-auto flex-1"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <FieldLabel label="Name (TH)" required />
                  <TextInput
                    required
                    value={form.nameTh}
                    onChange={(e) =>
                      setForm({ ...form, nameTh: e.target.value })
                    }
                  />
                </div>
                <div>
                  <FieldLabel label="Name (EN)" required />
                  <TextInput
                    required
                    value={form.nameEn}
                    onChange={(e) =>
                      setForm({ ...form, nameEn: e.target.value })
                    }
                  />
                </div>
                <div>
                  <FieldLabel label="Slug" required />
                  <TextInput
                    required
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <FieldLabel label="Short Description (TH)" required />
                  <TextArea
                    rows={2}
                    required
                    value={form.shortDescriptionTh}
                    onChange={(e) =>
                      setForm({ ...form, shortDescriptionTh: e.target.value })
                    }
                  />
                </div>
                <div>
                  <FieldLabel label="Short Description (EN)" required />
                  <TextArea
                    rows={2}
                    required
                    value={form.shortDescriptionEn}
                    onChange={(e) =>
                      setForm({ ...form, shortDescriptionEn: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <FieldLabel label="Category" required />
                  <CustomSelect
                    value={form.categoryId}
                    onChange={(val) => setForm({ ...form, categoryId: val })}
                    placeholder="เลือกหมวดหมู่"
                    options={(categoriesQuery.data ?? []).map((c) => ({
                      value: c.id,
                      label: c.nameEn,
                    }))}
                  />
                </div>
                <div>
                  <FieldLabel label="Cover Image (Media)" />
                  <CustomSelect
                    value={form.coverImageId}
                    onChange={(val) => setForm({ ...form, coverImageId: val })}
                    options={[
                      { value: '', label: 'ไม่มีภาพหน้าปก' },
                      ...(mediaQuery.data ?? []).map((m) => ({
                        value: m.id,
                        label: m.originalName,
                      })),
                    ]}
                  />
                </div>
                <div>
                  <FieldLabel label="Project Status" />
                  <CustomSelect
                    value={form.status}
                    onChange={(val) =>
                      setForm({ ...form, status: val as ProjectStatus })
                    }
                    options={[
                      { value: 'COMPLETED', label: 'COMPLETED' },
                      { value: 'IN_PROGRESS', label: 'IN_PROGRESS' },
                      { value: 'ARCHIVED', label: 'ARCHIVED' },
                    ]}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <FieldLabel label="Live URL" />
                  <TextInput
                    type="url"
                    placeholder="https://..."
                    value={form.liveUrl}
                    onChange={(e) =>
                      setForm({ ...form, liveUrl: e.target.value })
                    }
                  />
                </div>
                <div>
                  <FieldLabel label="GitHub URL" />
                  <TextInput
                    type="url"
                    placeholder="https://github.com/..."
                    value={form.githubUrl}
                    onChange={(e) =>
                      setForm({ ...form, githubUrl: e.target.value })
                    }
                  />
                </div>
              </div>

              <div>
                <FieldLabel label="Technologies" />
                <div className="flex flex-wrap gap-2">
                  {technologiesQuery.data?.map((tech) => {
                    const selected = form.technologyIds.includes(tech.id);
                    return (
                      <button
                        key={tech.id}
                        type="button"
                        onClick={() => toggleTech(tech.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition ${
                          selected
                            ? 'bg-accent text-white border-accent'
                            : 'bg-bg-primary text-text-primary border-border-subtle hover:bg-bg-secondary'
                        }`}
                      >
                        {tech.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <FieldLabel label="Overview (TH)" />
                  <TextArea
                    rows={3}
                    value={form.overviewTh}
                    onChange={(e) =>
                      setForm({ ...form, overviewTh: e.target.value })
                    }
                  />
                </div>
                <div>
                  <FieldLabel label="Overview (EN)" />
                  <TextArea
                    rows={3}
                    value={form.overviewEn}
                    onChange={(e) =>
                      setForm({ ...form, overviewEn: e.target.value })
                    }
                  />
                </div>
                <div>
                  <FieldLabel label="Problem Statement (TH)" />
                  <TextArea
                    rows={2}
                    value={form.problemTh}
                    onChange={(e) =>
                      setForm({ ...form, problemTh: e.target.value })
                    }
                  />
                </div>
                <div>
                  <FieldLabel label="Problem Statement (EN)" />
                  <TextArea
                    rows={2}
                    value={form.problemEn}
                    onChange={(e) =>
                      setForm({ ...form, problemEn: e.target.value })
                    }
                  />
                </div>
                <div>
                  <FieldLabel label="Solution (TH)" />
                  <TextArea
                    rows={2}
                    value={form.solutionTh}
                    onChange={(e) =>
                      setForm({ ...form, solutionTh: e.target.value })
                    }
                  />
                </div>
                <div>
                  <FieldLabel label="Solution (EN)" />
                  <TextArea
                    rows={2}
                    value={form.solutionEn}
                    onChange={(e) =>
                      setForm({ ...form, solutionEn: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* Key Features */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <FieldLabel label="Key Features" />
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        features: [
                          ...form.features,
                          { titleTh: '', titleEn: '' },
                        ],
                      })
                    }
                    className="text-xs font-medium text-accent hover:underline"
                  >
                    + เพิ่ม Feature
                  </button>
                </div>
                {form.features.map((feat, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 sm:grid-cols-11 gap-2 items-center"
                  >
                    <TextInput
                      placeholder="Title (TH)"
                      value={feat.titleTh}
                      onChange={(e) => {
                        const next = [...form.features];
                        next[idx] = { ...next[idx], titleTh: e.target.value };
                        setForm({ ...form, features: next });
                      }}
                      className="sm:col-span-5"
                    />
                    <TextInput
                      placeholder="Title (EN)"
                      value={feat.titleEn}
                      onChange={(e) => {
                        const next = [...form.features];
                        next[idx] = { ...next[idx], titleEn: e.target.value };
                        setForm({ ...form, features: next });
                      }}
                      className="sm:col-span-5"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setForm({
                          ...form,
                          features: form.features.filter((_, i) => i !== idx),
                        })
                      }
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg justify-self-end"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-border-subtle">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-border-subtle text-sm"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  disabled={saveMutation.isPending}
                  className="px-5 py-2 rounded-xl bg-accent text-white text-sm font-medium hover:opacity-95 disabled:opacity-60"
                >
                  {saveMutation.isPending ? 'กำลังบันทึก...' : 'บันทึกโปรเจกต์'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="ลบโปรเจกต์"
        description={`ต้องการลบ "${deleteTarget?.nameEn ?? ''}" ใช่หรือไม่?`}
        isLoading={deleteMutation.isPending}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) deleteMutation.mutate(deleteTarget.id);
        }}
      />
    </div>
  );
}


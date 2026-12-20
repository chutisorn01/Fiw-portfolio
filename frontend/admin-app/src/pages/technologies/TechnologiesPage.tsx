import { FormEvent, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { apiClient } from '@/shared/api/axios';
import { ApiResponse } from '@/shared/types/api';
import { Technology } from '@/shared/types/models';
import { ConfirmDialog } from '@/shared/ui/ConfirmDialog';
import { FieldLabel, TextInput } from '@/shared/ui/Field';
import {
  EmptyState,
  ErrorState,
  FeedbackBanner,
  LoadingState,
} from '@/shared/ui/States';

const INITIAL_FORM = {
  name: '',
  slug: '',
  category: '',
  websiteUrl: '',
};

export function TechnologiesPage() {
  const qc = useQueryClient();
  const [form, setForm] = useState(INITIAL_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Technology | null>(null);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['admin', 'technologies'],
    queryFn: async () => {
      const res = await apiClient.get<ApiResponse<Technology[]>>(
        '/admin/technologies',
      );
      return res.data.data;
    },
  });

  const saveMutation = useMutation({
    mutationFn: async () => {
      const payload = {
        name: form.name,
        slug: form.slug,
        category: form.category || undefined,
        websiteUrl: form.websiteUrl || undefined,
      };
      if (editingId) {
        await apiClient.patch(`/admin/technologies/${editingId}`, payload);
      } else {
        await apiClient.post('/admin/technologies', payload);
      }
    },
    onSuccess: () => {
      setFeedback({
        type: 'success',
        message: editingId ? 'อัปเดต Technology แล้ว' : 'เพิ่ม Technology แล้ว',
      });
      setForm(INITIAL_FORM);
      setEditingId(null);
      void qc.invalidateQueries({ queryKey: ['admin', 'technologies'] });
    },
    onError: (err) => {
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'ดำเนินการไม่สำเร็จ',
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiClient.delete(`/admin/technologies/${id}`);
    },
    onSuccess: () => {
      setDeleteTarget(null);
      setFeedback({ type: 'success', message: 'ลบ Technology แล้ว' });
      void qc.invalidateQueries({ queryKey: ['admin', 'technologies'] });
    },
    onError: (err) => {
      setDeleteTarget(null);
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'ลบไม่สำเร็จ',
      });
    },
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    saveMutation.mutate();
  };

  if (isLoading) return <LoadingState />;
  if (isError) {
    return (
      <ErrorState
        message={error instanceof Error ? error.message : 'โหลดข้อมูลไม่สำเร็จ'}
        onRetry={() => void refetch()}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Technologies</h1>
        <p className="text-sm text-text-secondary mt-1">
          จัดการเทคโนโลยีที่ใช้ในโปรเจกต์ต่างๆ
        </p>
      </div>

      {feedback && (
        <FeedbackBanner type={feedback.type} message={feedback.message} />
      )}

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-border-subtle bg-bg-primary p-5 space-y-4"
      >
        <h2 className="text-sm font-semibold">
          {editingId ? 'แก้ไข Technology' : 'เพิ่ม Technology ใหม่'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div>
            <FieldLabel label="Name" required />
            <TextInput
              required
              placeholder="NestJS"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div>
            <FieldLabel label="Slug" required />
            <TextInput
              required
              placeholder="nestjs"
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
            />
          </div>
          <div>
            <FieldLabel label="Category" />
            <TextInput
              placeholder="Backend"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            />
          </div>
          <div>
            <FieldLabel label="Website URL" />
            <TextInput
              type="url"
              placeholder="https://nestjs.com"
              value={form.websiteUrl}
              onChange={(e) => setForm({ ...form, websiteUrl: e.target.value })}
            />
          </div>
        </div>
        <div className="flex items-center gap-2 justify-end">
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(INITIAL_FORM);
              }}
              className="px-4 py-2 rounded-xl border border-border-subtle text-sm"
            >
              ยกเลิก
            </button>
          )}
          <button
            type="submit"
            disabled={saveMutation.isPending}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent text-white text-sm font-medium hover:opacity-95 disabled:opacity-60"
          >
            <Plus className="w-4 h-4" />
            <span>{editingId ? 'อัปเดต' : 'เพิ่ม Technology'}</span>
          </button>
        </div>
      </form>

      {!data || data.length === 0 ? (
        <EmptyState title="ยังไม่มี Technology" />
      ) : (
        <div className="rounded-2xl border border-border-subtle bg-bg-primary overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-bg-secondary/60 text-xs text-text-secondary border-b border-border-subtle">
                <tr>
                  <th className="px-4 py-3 font-medium">Name</th>
                  <th className="px-4 py-3 font-medium">Slug</th>
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {data.map((tech) => (
                  <tr key={tech.id}>
                    <td className="px-4 py-3 font-medium">{tech.name}</td>
                    <td className="px-4 py-3 font-mono text-xs">{tech.slug}</td>
                    <td className="px-4 py-3 text-text-secondary">
                      {tech.category ?? '-'}
                    </td>
                    <td className="px-4 py-3 text-right space-x-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(tech.id);
                          setForm({
                            name: tech.name,
                            slug: tech.slug,
                            category: tech.category ?? '',
                            websiteUrl: tech.websiteUrl ?? '',
                          });
                        }}
                        className="p-1.5 rounded-lg border border-border-subtle hover:bg-bg-secondary"
                        aria-label="Edit"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(tech)}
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

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="ลบ Technology"
        description={`ต้องการลบ "${deleteTarget?.name ?? ''}" ใช่หรือไม่?`}
        isLoading={deleteMutation.isPending}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) deleteMutation.mutate(deleteTarget.id);
        }}
      />
    </div>
  );
}


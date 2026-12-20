import { FormEvent, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { apiClient } from '@/shared/api/axios';
import { ApiResponse } from '@/shared/types/api';
import { Category } from '@/shared/types/models';
import { ConfirmDialog } from '@/shared/ui/ConfirmDialog';
import { FieldLabel, TextInput } from '@/shared/ui/Field';
import {
  EmptyState,
  ErrorState,
  FeedbackBanner,
  LoadingState,
} from '@/shared/ui/States';

const INITIAL_FORM = {
  nameTh: '',
  nameEn: '',
  slug: '',
  sortOrder: 0,
};

export function CategoriesPage() {
  const qc = useQueryClient();
  const [form, setForm] = useState(INITIAL_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['admin', 'categories'],
    queryFn: async () => {
      const res =
        await apiClient.get<ApiResponse<Category[]>>('/admin/categories');
      return res.data.data;
    },
  });

  const saveMutation = useMutation({
    mutationFn: async () => {
      if (editingId) {
        await apiClient.patch(`/admin/categories/${editingId}`, form);
      } else {
        await apiClient.post('/admin/categories', form);
      }
    },
    onSuccess: () => {
      setFeedback({
        type: 'success',
        message: editingId ? 'อัปเดต Category แล้ว' : 'เพิ่ม Category แล้ว',
      });
      setForm(INITIAL_FORM);
      setEditingId(null);
      void qc.invalidateQueries({ queryKey: ['admin', 'categories'] });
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
      await apiClient.delete(`/admin/categories/${id}`);
    },
    onSuccess: () => {
      setDeleteTarget(null);
      setFeedback({ type: 'success', message: 'ลบ Category แล้ว' });
      void qc.invalidateQueries({ queryKey: ['admin', 'categories'] });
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
        <h1 className="text-2xl font-semibold tracking-tight">Categories</h1>
        <p className="text-sm text-text-secondary mt-1">
          จัดการหมวดหมู่ผลงาน (ป้องกันการลบหมวดหมู่ที่ยังมีโปรเจกต์ใช้งานอยู่)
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
          {editingId ? 'แก้ไข Category' : 'เพิ่ม Category ใหม่'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div>
            <FieldLabel label="Name (TH)" required />
            <TextInput
              required
              value={form.nameTh}
              onChange={(e) => setForm({ ...form, nameTh: e.target.value })}
            />
          </div>
          <div>
            <FieldLabel label="Name (EN)" required />
            <TextInput
              required
              value={form.nameEn}
              onChange={(e) => setForm({ ...form, nameEn: e.target.value })}
            />
          </div>
          <div>
            <FieldLabel label="Slug" required />
            <TextInput
              required
              placeholder="web-app"
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
            />
          </div>
          <div>
            <FieldLabel label="Sort Order" />
            <TextInput
              type="number"
              min={0}
              value={form.sortOrder}
              onChange={(e) =>
                setForm({ ...form, sortOrder: Number(e.target.value) })
              }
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
            <span>{editingId ? 'อัปเดต' : 'เพิ่ม Category'}</span>
          </button>
        </div>
      </form>

      {!data || data.length === 0 ? (
        <EmptyState title="ยังไม่มี Category" />
      ) : (
        <div className="rounded-2xl border border-border-subtle bg-bg-primary overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-bg-secondary/60 text-xs text-text-secondary border-b border-border-subtle">
                <tr>
                  <th className="px-4 py-3 font-medium">Name (TH / EN)</th>
                  <th className="px-4 py-3 font-medium">Slug</th>
                  <th className="px-4 py-3 font-medium">Projects</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {data.map((cat) => (
                  <tr key={cat.id}>
                    <td className="px-4 py-3">
                      <p className="font-medium">{cat.nameTh}</p>
                      <p className="text-xs text-text-secondary">{cat.nameEn}</p>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs">{cat.slug}</td>
                    <td className="px-4 py-3">{cat._count?.projects ?? 0}</td>
                    <td className="px-4 py-3 text-right space-x-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(cat.id);
                          setForm({
                            nameTh: cat.nameTh,
                            nameEn: cat.nameEn,
                            slug: cat.slug,
                            sortOrder: cat.sortOrder,
                          });
                        }}
                        className="p-1.5 rounded-lg border border-border-subtle hover:bg-bg-secondary"
                        aria-label="Edit"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(cat)}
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
        title="ลบ Category"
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


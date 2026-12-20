import { FormEvent, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { apiClient } from '@/shared/api/axios';
import { ApiResponse } from '@/shared/types/api';
import { Skill } from '@/shared/types/models';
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
  category: '',
  proficiency: 80,
  sortOrder: 0,
};

export function SkillsPage() {
  const qc = useQueryClient();
  const [form, setForm] = useState(INITIAL_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Skill | null>(null);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['admin', 'skills'],
    queryFn: async () => {
      const res = await apiClient.get<ApiResponse<Skill[]>>('/admin/skills');
      return res.data.data;
    },
  });

  const saveMutation = useMutation({
    mutationFn: async () => {
      if (editingId) {
        await apiClient.patch(`/admin/skills/${editingId}`, form);
      } else {
        await apiClient.post('/admin/skills', form);
      }
    },
    onSuccess: () => {
      setFeedback({
        type: 'success',
        message: editingId ? 'อัปเดต Skill แล้ว' : 'เพิ่ม Skill แล้ว',
      });
      setForm(INITIAL_FORM);
      setEditingId(null);
      void qc.invalidateQueries({ queryKey: ['admin', 'skills'] });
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
      await apiClient.delete(`/admin/skills/${id}`);
    },
    onSuccess: () => {
      setDeleteTarget(null);
      setFeedback({ type: 'success', message: 'ลบ Skill แล้ว' });
      void qc.invalidateQueries({ queryKey: ['admin', 'skills'] });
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
        message={error instanceof Error ? error.message : 'โหลด Skills ไม่สำเร็จ'}
        onRetry={() => void refetch()}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Skills</h1>
        <p className="text-sm text-text-secondary mt-1">
          จัดการทักษะและระดับความสามารถแยกตามหมวดหมู่
        </p>
      </div>

      {feedback && (
        <FeedbackBanner type={feedback.type} message={feedback.message} />
      )}

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-border-subtle bg-bg-primary p-5 space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div>
            <FieldLabel label="Skill Name" required />
            <TextInput
              required
              placeholder="React"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div>
            <FieldLabel label="Category" required />
            <TextInput
              required
              placeholder="Frontend Development"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            />
          </div>
          <div>
            <FieldLabel label="Proficiency (1-100)" />
            <TextInput
              type="number"
              min={1}
              max={100}
              value={form.proficiency}
              onChange={(e) =>
                setForm({ ...form, proficiency: Number(e.target.value) })
              }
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
        <div className="flex justify-end gap-2">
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
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent text-white text-sm font-medium"
          >
            <Plus className="w-4 h-4" />
            <span>{editingId ? 'อัปเดต' : 'เพิ่ม Skill'}</span>
          </button>
        </div>
      </form>

      {!data || data.length === 0 ? (
        <EmptyState title="ยังไม่มีข้อมูล Skill" />
      ) : (
        <div className="rounded-2xl border border-border-subtle bg-bg-primary overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-bg-secondary/60 text-xs text-text-secondary border-b border-border-subtle">
                <tr>
                  <th className="px-4 py-3 font-medium">Name</th>
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 font-medium">Proficiency</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {data.map((skill) => (
                  <tr key={skill.id}>
                    <td className="px-4 py-3 font-medium">{skill.name}</td>
                    <td className="px-4 py-3 text-text-secondary">
                      {skill.category}
                    </td>
                    <td className="px-4 py-3">{skill.proficiency ?? '-'}%</td>
                    <td className="px-4 py-3 text-right space-x-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(skill.id);
                          setForm({
                            name: skill.name,
                            category: skill.category,
                            proficiency: skill.proficiency ?? 80,
                            sortOrder: skill.sortOrder,
                          });
                        }}
                        className="p-1.5 rounded-lg border border-border-subtle hover:bg-bg-secondary"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(skill)}
                        className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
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
        title="ลบ Skill"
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


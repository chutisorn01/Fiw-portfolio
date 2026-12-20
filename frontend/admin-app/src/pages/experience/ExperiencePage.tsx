import { FormEvent, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { apiClient } from '@/shared/api/axios';
import { ApiResponse } from '@/shared/types/api';
import { Experience } from '@/shared/types/models';
import { ConfirmDialog } from '@/shared/ui/ConfirmDialog';
import { FieldLabel, TextArea, TextInput } from '@/shared/ui/Field';
import {
  EmptyState,
  ErrorState,
  FeedbackBanner,
  LoadingState,
} from '@/shared/ui/States';

const INITIAL_FORM = {
  positionTh: '',
  positionEn: '',
  organization: '',
  descriptionTh: '',
  descriptionEn: '',
  startDate: '',
  endDate: '',
  isCurrent: false,
  sortOrder: 0,
};

export function ExperiencePage() {
  const qc = useQueryClient();
  const [form, setForm] = useState(INITIAL_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Experience | null>(null);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['admin', 'experiences'],
    queryFn: async () => {
      const res = await apiClient.get<ApiResponse<Experience[]>>(
        '/admin/experiences',
      );
      return res.data.data;
    },
  });

  const saveMutation = useMutation({
    mutationFn: async () => {
      const payload = {
        ...form,
        startDate: new Date(form.startDate).toISOString(),
        endDate:
          form.isCurrent || !form.endDate
            ? null
            : new Date(form.endDate).toISOString(),
      };
      if (editingId) {
        await apiClient.patch(`/admin/experiences/${editingId}`, payload);
      } else {
        await apiClient.post('/admin/experiences', payload);
      }
    },
    onSuccess: () => {
      setFeedback({
        type: 'success',
        message: editingId ? 'อัปเดต Experience แล้ว' : 'เพิ่ม Experience แล้ว',
      });
      setForm(INITIAL_FORM);
      setEditingId(null);
      void qc.invalidateQueries({ queryKey: ['admin', 'experiences'] });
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
      await apiClient.delete(`/admin/experiences/${id}`);
    },
    onSuccess: () => {
      setDeleteTarget(null);
      setFeedback({ type: 'success', message: 'ลบ Experience แล้ว' });
      void qc.invalidateQueries({ queryKey: ['admin', 'experiences'] });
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
        message={
          error instanceof Error ? error.message : 'โหลด Experience ไม่สำเร็จ'
        }
        onRetry={() => void refetch()}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Experience</h1>
        <p className="text-sm text-text-secondary mt-1">
          จัดการประสบการณ์ทำงานและประสบการณ์พัฒนาโปรเจกต์
        </p>
      </div>

      {feedback && (
        <FeedbackBanner type={feedback.type} message={feedback.message} />
      )}

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-border-subtle bg-bg-primary p-5 space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <FieldLabel label="Position (TH)" required />
            <TextInput
              required
              value={form.positionTh}
              onChange={(e) => setForm({ ...form, positionTh: e.target.value })}
            />
          </div>
          <div>
            <FieldLabel label="Position (EN)" required />
            <TextInput
              required
              value={form.positionEn}
              onChange={(e) => setForm({ ...form, positionEn: e.target.value })}
            />
          </div>
          <div>
            <FieldLabel label="Organization" required />
            <TextInput
              required
              value={form.organization}
              onChange={(e) =>
                setForm({ ...form, organization: e.target.value })
              }
            />
          </div>
          <div>
            <FieldLabel label="Start Date" required />
            <TextInput
              type="date"
              required
              value={form.startDate}
              onChange={(e) => setForm({ ...form, startDate: e.target.value })}
            />
          </div>
          <div>
            <FieldLabel label="End Date" />
            <TextInput
              type="date"
              disabled={form.isCurrent}
              value={form.endDate}
              onChange={(e) => setForm({ ...form, endDate: e.target.value })}
            />
          </div>
          <div className="flex items-end pb-2">
            <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={form.isCurrent}
                onChange={(e) =>
                  setForm({ ...form, isCurrent: e.target.checked })
                }
              />
              <span>Current Position</span>
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <FieldLabel label="Description (TH)" />
            <TextArea
              rows={2}
              value={form.descriptionTh}
              onChange={(e) =>
                setForm({ ...form, descriptionTh: e.target.value })
              }
            />
          </div>
          <div>
            <FieldLabel label="Description (EN)" />
            <TextArea
              rows={2}
              value={form.descriptionEn}
              onChange={(e) =>
                setForm({ ...form, descriptionEn: e.target.value })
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
            <span>{editingId ? 'อัปเดต' : 'เพิ่ม Experience'}</span>
          </button>
        </div>
      </form>

      {!data || data.length === 0 ? (
        <EmptyState title="ยังไม่มีข้อมูล Experience" />
      ) : (
        <div className="space-y-3">
          {data.map((exp) => (
            <div
              key={exp.id}
              className="rounded-2xl border border-border-subtle bg-bg-primary p-5 flex items-start justify-between gap-4"
            >
              <div className="space-y-1">
                <h3 className="font-semibold text-sm">{exp.positionEn}</h3>
                <p className="text-xs text-text-secondary">
                  {exp.organization} • {exp.startDate.slice(0, 10)} –{' '}
                  {exp.isCurrent ? 'Present' : exp.endDate?.slice(0, 10) ?? '-'}
                </p>
                {exp.descriptionEn && (
                  <p className="text-xs text-text-secondary pt-1">
                    {exp.descriptionEn}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(exp.id);
                    setForm({
                      positionTh: exp.positionTh,
                      positionEn: exp.positionEn,
                      organization: exp.organization,
                      descriptionTh: exp.descriptionTh ?? '',
                      descriptionEn: exp.descriptionEn ?? '',
                      startDate: exp.startDate.slice(0, 10),
                      endDate: exp.endDate ? exp.endDate.slice(0, 10) : '',
                      isCurrent: exp.isCurrent,
                      sortOrder: exp.sortOrder,
                    });
                  }}
                  className="p-1.5 rounded-lg border border-border-subtle hover:bg-bg-secondary"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(exp)}
                  className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="ลบ Experience"
        description={`ต้องการลบ "${deleteTarget?.positionEn ?? ''}" ใช่หรือไม่?`}
        isLoading={deleteMutation.isPending}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) deleteMutation.mutate(deleteTarget.id);
        }}
      />
    </div>
  );
}


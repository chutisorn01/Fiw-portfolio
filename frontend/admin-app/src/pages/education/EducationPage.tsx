import { FormEvent, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { apiClient } from '@/shared/api/axios';
import { ApiResponse } from '@/shared/types/api';
import { Education } from '@/shared/types/models';
import { ConfirmDialog } from '@/shared/ui/ConfirmDialog';
import { FieldLabel, TextArea, TextInput } from '@/shared/ui/Field';
import {
  EmptyState,
  ErrorState,
  FeedbackBanner,
  LoadingState,
} from '@/shared/ui/States';

const INITIAL_FORM = {
  institution: '',
  degreeTh: '',
  degreeEn: '',
  fieldOfStudy: '',
  startDate: '',
  endDate: '',
  descriptionTh: '',
  descriptionEn: '',
};

export function EducationPage() {
  const qc = useQueryClient();
  const [form, setForm] = useState(INITIAL_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Education | null>(null);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['admin', 'education'],
    queryFn: async () => {
      const res =
        await apiClient.get<ApiResponse<Education[]>>('/admin/education');
      return res.data.data;
    },
  });

  const saveMutation = useMutation({
    mutationFn: async () => {
      const payload = {
        ...form,
        startDate: new Date(form.startDate).toISOString(),
        endDate: form.endDate ? new Date(form.endDate).toISOString() : null,
      };
      if (editingId) {
        await apiClient.patch(`/admin/education/${editingId}`, payload);
      } else {
        await apiClient.post('/admin/education', payload);
      }
    },
    onSuccess: () => {
      setFeedback({
        type: 'success',
        message: editingId ? 'อัปเดตข้อมูลการศึกษาแล้ว' : 'เพิ่มข้อมูลการศึกษาแล้ว',
      });
      setForm(INITIAL_FORM);
      setEditingId(null);
      void qc.invalidateQueries({ queryKey: ['admin', 'education'] });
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
      await apiClient.delete(`/admin/education/${id}`);
    },
    onSuccess: () => {
      setDeleteTarget(null);
      setFeedback({ type: 'success', message: 'ลบข้อมูลการศึกษาแล้ว' });
      void qc.invalidateQueries({ queryKey: ['admin', 'education'] });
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
          error instanceof Error ? error.message : 'โหลดข้อมูลการศึกษาไม่สำเร็จ'
        }
        onRetry={() => void refetch()}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Education</h1>
        <p className="text-sm text-text-secondary mt-1">
          จัดการประวัติการศึกษาสำหรับแสดงในหน้า Experience และ Resume
        </p>
      </div>

      {feedback && (
        <FeedbackBanner type={feedback.type} message={feedback.message} />
      )}

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-border-subtle bg-bg-primary p-5 space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <FieldLabel label="Institution (สถาบันการศึกษา)" required />
            <TextInput
              required
              value={form.institution}
              onChange={(e) =>
                setForm({ ...form, institution: e.target.value })
              }
            />
          </div>
          <div>
            <FieldLabel label="Field of Study (สาขาวิชา)" required />
            <TextInput
              required
              value={form.fieldOfStudy}
              onChange={(e) =>
                setForm({ ...form, fieldOfStudy: e.target.value })
              }
            />
          </div>
          <div>
            <FieldLabel label="Degree (TH)" required />
            <TextInput
              required
              placeholder="ปริญญาตรี"
              value={form.degreeTh}
              onChange={(e) => setForm({ ...form, degreeTh: e.target.value })}
            />
          </div>
          <div>
            <FieldLabel label="Degree (EN)" required />
            <TextInput
              required
              placeholder="Bachelor's Degree"
              value={form.degreeEn}
              onChange={(e) => setForm({ ...form, degreeEn: e.target.value })}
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
              value={form.endDate}
              onChange={(e) => setForm({ ...form, endDate: e.target.value })}
            />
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
            <span>{editingId ? 'อัปเดต' : 'เพิ่มการศึกษา'}</span>
          </button>
        </div>
      </form>

      {!data || data.length === 0 ? (
        <EmptyState title="ยังไม่มีข้อมูลการศึกษา" />
      ) : (
        <div className="space-y-3">
          {data.map((edu) => (
            <div
              key={edu.id}
              className="rounded-2xl border border-border-subtle bg-bg-primary p-5 flex items-start justify-between gap-4"
            >
              <div className="space-y-1">
                <h3 className="font-semibold text-sm">
                  {edu.degreeEn} — {edu.fieldOfStudy}
                </h3>
                <p className="text-xs text-text-secondary">
                  {edu.institution} • {edu.startDate.slice(0, 10)} –{' '}
                  {edu.endDate ? edu.endDate.slice(0, 10) : 'Present'}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(edu.id);
                    setForm({
                      institution: edu.institution,
                      degreeTh: edu.degreeTh,
                      degreeEn: edu.degreeEn,
                      fieldOfStudy: edu.fieldOfStudy,
                      startDate: edu.startDate.slice(0, 10),
                      endDate: edu.endDate ? edu.endDate.slice(0, 10) : '',
                      descriptionTh: edu.descriptionTh ?? '',
                      descriptionEn: edu.descriptionEn ?? '',
                    });
                  }}
                  className="p-1.5 rounded-lg border border-border-subtle hover:bg-bg-secondary"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(edu)}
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
        title="ลบข้อมูลการศึกษา"
        description={`ต้องการลบ "${deleteTarget?.institution ?? ''}" ใช่หรือไม่?`}
        isLoading={deleteMutation.isPending}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) deleteMutation.mutate(deleteTarget.id);
        }}
      />
    </div>
  );
}


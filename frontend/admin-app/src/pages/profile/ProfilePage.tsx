import { FormEvent, useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/shared/api/axios';
import { env } from '@/shared/config/env';
import { ApiResponse } from '@/shared/types/api';
import { MediaItem, Profile } from '@/shared/types/models';
import { CustomSelect } from '@/shared/ui/CustomSelect';
import { FieldLabel, TextArea, TextInput } from '@/shared/ui/Field';
import {
  ErrorState,
  FeedbackBanner,
  LoadingState,
} from '@/shared/ui/States';

export function ProfilePage() {
  const qc = useQueryClient();
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const [form, setForm] = useState({
    fullNameTh: '',
    fullNameEn: '',
    titleTh: '',
    titleEn: '',
    bioTh: '',
    bioEn: '',
    profileImageId: '',
    email: '',
    phone: '',
    location: '',
    githubUrl: '',
    linkedinUrl: '',
    facebookUrl: '',
    resumeUrl: '',
  });

  const mediaQuery = useQuery({
    queryKey: ['admin', 'media', ''],
    queryFn: async () => {
      const res = await apiClient.get<ApiResponse<MediaItem[]>>('/admin/media');
      return res.data.data;
    },
  });

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['admin', 'profile'],
    queryFn: async () => {
      const res =
        await apiClient.get<ApiResponse<Profile>>('/admin/profile');
      return res.data.data;
    },
  });

  useEffect(() => {
    if (data) {
      setForm({
        fullNameTh: data.fullNameTh ?? '',
        fullNameEn: data.fullNameEn ?? '',
        titleTh: data.titleTh ?? '',
        titleEn: data.titleEn ?? '',
        bioTh: data.bioTh ?? '',
        bioEn: data.bioEn ?? '',
        profileImageId: data.profileImageId ?? '',
        email: data.email ?? '',
        phone: data.phone ?? '',
        location: data.location ?? '',
        githubUrl: data.githubUrl ?? '',
        linkedinUrl: data.linkedinUrl ?? '',
        facebookUrl: data.facebookUrl ?? '',
        resumeUrl: data.resumeUrl ?? '',
      });
    }
  }, [data]);

  const mutation = useMutation({
    mutationFn: async () => {
      const payload = {
        ...form,
        profileImageId: form.profileImageId || null,
        phone: form.phone || null,
        location: form.location || null,
        githubUrl: form.githubUrl || null,
        linkedinUrl: form.linkedinUrl || null,
        facebookUrl: form.facebookUrl || null,
        resumeUrl: form.resumeUrl || null,
      };
      await apiClient.patch('/admin/profile', payload);
    },
    onSuccess: () => {
      setFeedback({ type: 'success', message: 'บันทึกข้อมูล Profile เรียบร้อย' });
      void qc.invalidateQueries({ queryKey: ['admin', 'profile'] });
    },
    onError: (err) => {
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'บันทึกไม่สำเร็จ',
      });
    },
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    mutation.mutate();
  };

  if (isLoading) return <LoadingState />;
  if (isError) {
    return (
      <ErrorState
        message={error instanceof Error ? error.message : 'โหลด Profile ไม่สำเร็จ'}
        onRetry={() => void refetch()}
      />
    );
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Profile</h1>
        <p className="text-sm text-text-secondary mt-1">
          จัดการข้อมูลส่วนตัว ประวัติ และลิงก์โซเชียลมีเดีย
        </p>
      </div>

      {feedback && (
        <FeedbackBanner type={feedback.type} message={feedback.message} />
      )}

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-border-subtle bg-bg-primary p-6 space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-2 border-b border-border-subtle">
          {(() => {
            const selectedMedia = mediaQuery.data?.find(
              (m) => m.id === form.profileImageId,
            );
            return selectedMedia ? (
              <img
                src={`${env.apiUrl}/media/file/${selectedMedia.storageKey}`}
                alt="Profile preview"
                className="w-20 h-20 rounded-2xl object-cover border border-border-subtle shrink-0"
              />
            ) : (
              <div className="w-20 h-20 rounded-2xl bg-bg-secondary border border-border-subtle flex items-center justify-center text-xs text-text-secondary shrink-0">
                No Photo
              </div>
            );
          })()}
          <div className="flex-1 min-w-0">
            <FieldLabel label="Profile Image (เลือกจาก Media Library)" />
            <CustomSelect
              value={form.profileImageId}
              onChange={(val) => setForm({ ...form, profileImageId: val })}
              options={[
                { value: '', label: 'ไม่มีรูปโปรไฟล์' },
                ...(mediaQuery.data ?? []).map((m) => ({
                  value: m.id,
                  label: m.originalName,
                })),
              ]}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <FieldLabel label="Full Name (TH)" required />
            <TextInput
              required
              value={form.fullNameTh}
              onChange={(e) => setForm({ ...form, fullNameTh: e.target.value })}
            />
          </div>
          <div>
            <FieldLabel label="Full Name (EN)" required />
            <TextInput
              required
              value={form.fullNameEn}
              onChange={(e) => setForm({ ...form, fullNameEn: e.target.value })}
            />
          </div>
          <div>
            <FieldLabel label="Professional Title (TH)" required />
            <TextInput
              required
              value={form.titleTh}
              onChange={(e) => setForm({ ...form, titleTh: e.target.value })}
            />
          </div>
          <div>
            <FieldLabel label="Professional Title (EN)" required />
            <TextInput
              required
              value={form.titleEn}
              onChange={(e) => setForm({ ...form, titleEn: e.target.value })}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <FieldLabel label="Biography (TH)" required />
            <TextArea
              rows={4}
              required
              value={form.bioTh}
              onChange={(e) => setForm({ ...form, bioTh: e.target.value })}
            />
          </div>
          <div>
            <FieldLabel label="Biography (EN)" required />
            <TextArea
              rows={4}
              required
              value={form.bioEn}
              onChange={(e) => setForm({ ...form, bioEn: e.target.value })}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <FieldLabel label="Email" required />
            <TextInput
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div>
            <FieldLabel label="Phone" />
            <TextInput
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>
          <div>
            <FieldLabel label="Location" />
            <TextInput
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <FieldLabel label="GitHub URL" />
            <TextInput
              type="url"
              placeholder="https://github.com/..."
              value={form.githubUrl}
              onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
            />
          </div>
          <div>
            <FieldLabel label="LinkedIn URL" />
            <TextInput
              type="url"
              placeholder="https://linkedin.com/in/..."
              value={form.linkedinUrl}
              onChange={(e) =>
                setForm({ ...form, linkedinUrl: e.target.value })
              }
            />
          </div>
          <div>
            <FieldLabel label="Facebook URL" />
            <TextInput
              type="url"
              placeholder="https://facebook.com/..."
              value={form.facebookUrl}
              onChange={(e) =>
                setForm({ ...form, facebookUrl: e.target.value })
              }
            />
          </div>
          <div>
            <FieldLabel label="Resume / CV URL" />
            <TextInput
              type="url"
              placeholder="https://..."
              value={form.resumeUrl}
              onChange={(e) => setForm({ ...form, resumeUrl: e.target.value })}
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={mutation.isPending}
            className="px-5 py-2.5 rounded-xl bg-accent text-white text-sm font-medium hover:opacity-95 disabled:opacity-60"
          >
            {mutation.isPending ? 'กำลังบันทึก...' : 'บันทึก Profile'}
          </button>
        </div>
      </form>
    </div>
  );
}


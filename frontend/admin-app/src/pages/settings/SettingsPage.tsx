import { FormEvent, useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/shared/api/axios';
import { ApiResponse } from '@/shared/types/api';
import { CustomSelect } from '@/shared/ui/CustomSelect';
import { FieldLabel, TextInput } from '@/shared/ui/Field';
import {
  ErrorState,
  FeedbackBanner,
  LoadingState,
} from '@/shared/ui/States';

export function SettingsPage() {
  const qc = useQueryClient();
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const [values, setValues] = useState<Record<string, string>>({
    siteTitleTh: '',
    siteTitleEn: '',
    siteDescriptionTh: '',
    siteDescriptionEn: '',
    defaultLanguage: 'th',
    maintenanceMode: 'false',
  });

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['admin', 'settings'],
    queryFn: async () => {
      const res = await apiClient.get<ApiResponse<Record<string, string>>>(
        '/admin/settings',
      );
      return res.data.data;
    },
  });

  useEffect(() => {
    if (data) {
      setValues((prev) => ({ ...prev, ...data }));
    }
  }, [data]);

  const mutation = useMutation({
    mutationFn: async () => {
      const items = Object.entries(values).map(([key, value]) => ({
        key,
        value,
      }));
      await apiClient.patch('/admin/settings', { items });
    },
    onSuccess: () => {
      setFeedback({ type: 'success', message: 'บันทึกการตั้งค่าเรียบร้อย' });
      void qc.invalidateQueries({ queryKey: ['admin', 'settings'] });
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
        message={error instanceof Error ? error.message : 'โหลด Settings ไม่สำเร็จ'}
        onRetry={() => void refetch()}
      />
    );
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-sm text-text-secondary mt-1">
          ตั้งค่าเว็บไซต์ ภาษาเริ่มต้น SEO และโหมดปิดปรับปรุง
        </p>
      </div>

      {feedback && (
        <FeedbackBanner type={feedback.type} message={feedback.message} />
      )}

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-border-subtle bg-bg-primary p-6 space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <FieldLabel label="Website Title (TH)" />
            <TextInput
              value={values.siteTitleTh ?? ''}
              onChange={(e) =>
                setValues({ ...values, siteTitleTh: e.target.value })
              }
            />
          </div>
          <div>
            <FieldLabel label="Website Title (EN)" />
            <TextInput
              value={values.siteTitleEn ?? ''}
              onChange={(e) =>
                setValues({ ...values, siteTitleEn: e.target.value })
              }
            />
          </div>
          <div>
            <FieldLabel label="Website Description (TH)" />
            <TextInput
              value={values.siteDescriptionTh ?? ''}
              onChange={(e) =>
                setValues({ ...values, siteDescriptionTh: e.target.value })
              }
            />
          </div>
          <div>
            <FieldLabel label="Website Description (EN)" />
            <TextInput
              value={values.siteDescriptionEn ?? ''}
              onChange={(e) =>
                setValues({ ...values, siteDescriptionEn: e.target.value })
              }
            />
          </div>
          <div>
            <FieldLabel label="Default Language" />
            <CustomSelect
              value={values.defaultLanguage ?? 'th'}
              onChange={(val) =>
                setValues({ ...values, defaultLanguage: val })
              }
              options={[
                { value: 'th', label: 'ไทย (TH)' },
                { value: 'en', label: 'English (EN)' },
              ]}
            />
          </div>
          <div>
            <FieldLabel label="Maintenance Mode" />
            <CustomSelect
              value={values.maintenanceMode ?? 'false'}
              onChange={(val) =>
                setValues({ ...values, maintenanceMode: val })
              }
              options={[
                { value: 'false', label: 'ปิด (ออนไลน์ปกติ)' },
                { value: 'true', label: 'เปิด (Maintenance Mode)' },
              ]}
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={mutation.isPending}
            className="px-5 py-2.5 rounded-xl bg-accent text-white text-sm font-medium hover:opacity-95 disabled:opacity-60"
          >
            {mutation.isPending ? 'กำลังบันทึก...' : 'บันทึกการตั้งค่า'}
          </button>
        </div>
      </form>
    </div>
  );
}


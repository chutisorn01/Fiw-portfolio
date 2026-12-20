import { ChangeEvent, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Copy, Search, Trash2, Upload } from 'lucide-react';
import { apiClient } from '@/shared/api/axios';
import { env } from '@/shared/config/env';
import { ApiResponse } from '@/shared/types/api';
import { MediaItem } from '@/shared/types/models';
import { ConfirmDialog } from '@/shared/ui/ConfirmDialog';
import { TextInput } from '@/shared/ui/Field';
import {
  EmptyState,
  ErrorState,
  FeedbackBanner,
  LoadingState,
} from '@/shared/ui/States';

export function MediaPage() {
  const qc = useQueryClient();
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<MediaItem | null>(null);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['admin', 'media', search],
    queryFn: async () => {
      const res = await apiClient.get<ApiResponse<MediaItem[]>>(
        '/admin/media',
        { params: search ? { q: search } : undefined },
      );
      return res.data.data;
    },
  });

  const uploadMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('file', file);
      await apiClient.post('/admin/media/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
    },
    onSuccess: () => {
      setFeedback({ type: 'success', message: 'อัปโหลดรูปภาพเรียบร้อย' });
      void qc.invalidateQueries({ queryKey: ['admin', 'media'] });
    },
    onError: (err) => {
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'อัปโหลดไม่สำเร็จ',
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiClient.delete(`/admin/media/${id}`);
    },
    onSuccess: () => {
      setDeleteTarget(null);
      setFeedback({ type: 'success', message: 'ลบรูปภาพเรียบร้อย' });
      void qc.invalidateQueries({ queryKey: ['admin', 'media'] });
    },
    onError: (err) => {
      setDeleteTarget(null);
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'ลบไม่สำเร็จ',
      });
    },
  });

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFeedback(null);
      uploadMutation.mutate(file);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Media Library
          </h1>
          <p className="text-sm text-text-secondary mt-1">
            อัปโหลดและจัดการรูปภาพ (รองรับ JPEG, PNG, WebP, AVIF)
          </p>
        </div>

        <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-accent text-white text-sm font-medium cursor-pointer hover:opacity-95">
          <Upload className="w-4 h-4" />
          <span>
            {uploadMutation.isPending ? 'กำลังอัปโหลด...' : 'อัปโหลดรูปภาพ'}
          </span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            className="hidden"
            disabled={uploadMutation.isPending}
            onChange={handleFileChange}
          />
        </label>
      </div>

      {feedback && (
        <FeedbackBanner type={feedback.type} message={feedback.message} />
      )}

      <div className="relative max-w-sm">
        <Search className="w-4 h-4 text-text-secondary absolute left-3.5 top-1/2 -translate-y-1/2" />
        <TextInput
          placeholder="ค้นหาชื่อไฟล์..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      {isLoading ? (
        <LoadingState />
      ) : isError ? (
        <ErrorState
          message={error instanceof Error ? error.message : 'โหลด Media ไม่สำเร็จ'}
          onRetry={() => void refetch()}
        />
      ) : !data || data.length === 0 ? (
        <EmptyState title="ยังไม่มีรูปภาพในคลัง" />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {data.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-border-subtle bg-bg-primary overflow-hidden flex flex-col"
            >
              <div className="aspect-video bg-bg-secondary overflow-hidden">
                <img
                  src={`${env.apiUrl}/media/file/${item.storageKey}`}
                  alt={item.altTextEn ?? item.originalName}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-3 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium truncate">
                    {item.originalName}
                  </p>
                  <p className="text-[11px] text-text-secondary">
                    {(item.fileSize / 1024).toFixed(1)} KB
                  </p>
                </div>
                <div className="flex items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      void navigator.clipboard.writeText(item.id);
                      setFeedback({
                        type: 'success',
                        message: `คัดลอก Media ID: ${item.id}`,
                      });
                    }}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-border-subtle text-[11px] hover:bg-bg-secondary"
                  >
                    <Copy className="w-3 h-3" />
                    <span>Copy ID</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(item)}
                    className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                    aria-label="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="ลบรูปภาพ"
        description={`ต้องการลบ "${deleteTarget?.originalName ?? ''}" ใช่หรือไม่?`}
        isLoading={deleteMutation.isPending}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) deleteMutation.mutate(deleteTarget.id);
        }}
      />
    </div>
  );
}


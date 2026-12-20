import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Archive, Check, MailOpen, Search, Trash2 } from 'lucide-react';
import { apiClient } from '@/shared/api/axios';
import { ApiResponse } from '@/shared/types/api';
import { Message, MessageStatus } from '@/shared/types/models';
import { ConfirmDialog } from '@/shared/ui/ConfirmDialog';
import { CustomSelect } from '@/shared/ui/CustomSelect';
import { TextInput } from '@/shared/ui/Field';
import {
  EmptyState,
  ErrorState,
  FeedbackBanner,
  LoadingState,
} from '@/shared/ui/States';

export function MessagesPage() {
  const qc = useQueryClient();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<Message | null>(null);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['admin', 'messages', search, statusFilter],
    queryFn: async () => {
      const res = await apiClient.get<ApiResponse<Message[]>>(
        '/admin/messages',
        {
          params: {
            ...(search ? { q: search } : {}),
            ...(statusFilter ? { status: statusFilter } : {}),
          },
        },
      );
      return res.data.data;
    },
  });

  const statusMutation = useMutation({
    mutationFn: async ({
      id,
      status,
    }: {
      id: string;
      status: MessageStatus;
    }) => {
      await apiClient.patch(`/admin/messages/${id}/status`, { status });
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['admin', 'messages'] });
      void qc.invalidateQueries({ queryKey: ['admin', 'dashboard'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiClient.delete(`/admin/messages/${id}`);
    },
    onSuccess: () => {
      setDeleteTarget(null);
      setFeedback({ type: 'success', message: 'ลบข้อความเรียบร้อย' });
      void qc.invalidateQueries({ queryKey: ['admin', 'messages'] });
      void qc.invalidateQueries({ queryKey: ['admin', 'dashboard'] });
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Messages</h1>
        <p className="text-sm text-text-secondary mt-1">
          กล่องข้อความติดต่อจากหน้าเว็บไซต์
        </p>
      </div>

      {feedback && (
        <FeedbackBanner type={feedback.type} message={feedback.message} />
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-text-secondary absolute left-3.5 top-1/2 -translate-y-1/2" />
          <TextInput
            placeholder="ค้นหาชื่อ, อีเมล, หัวข้อ..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <CustomSelect
          value={statusFilter}
          onChange={setStatusFilter}
          options={[
            { value: '', label: 'ทุกสถานะ' },
            { value: 'UNREAD', label: 'Unread' },
            { value: 'READ', label: 'Read' },
            { value: 'ARCHIVED', label: 'Archived' },
          ]}
          className="sm:w-44"
        />
      </div>

      {isLoading ? (
        <LoadingState />
      ) : isError ? (
        <ErrorState
          message={
            error instanceof Error ? error.message : 'โหลดข้อความไม่สำเร็จ'
          }
          onRetry={() => void refetch()}
        />
      ) : !data || data.length === 0 ? (
        <EmptyState title="ยังไม่มีข้อความติดต่อ" />
      ) : (
        <div className="space-y-3">
          {data.map((msg) => (
            <div
              key={msg.id}
              className={`rounded-2xl border bg-bg-primary p-5 space-y-3 ${
                msg.status === 'UNREAD'
                  ? 'border-accent/40'
                  : 'border-border-subtle'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-sm">{msg.subject}</h3>
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-bg-secondary text-text-secondary">
                      {msg.status}
                    </span>
                  </div>
                  <p className="text-xs text-text-secondary">
                    จาก: {msg.name} ({msg.email}) •{' '}
                    {new Date(msg.createdAt).toLocaleString('th-TH')}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {msg.status !== 'READ' && (
                    <button
                      type="button"
                      onClick={() =>
                        statusMutation.mutate({ id: msg.id, status: 'READ' })
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-border-subtle text-xs hover:bg-bg-secondary"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Read</span>
                    </button>
                  )}
                  {msg.status === 'READ' && (
                    <button
                      type="button"
                      onClick={() =>
                        statusMutation.mutate({ id: msg.id, status: 'UNREAD' })
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-border-subtle text-xs hover:bg-bg-secondary"
                    >
                      <MailOpen className="w-3.5 h-3.5" />
                      <span>Unread</span>
                    </button>
                  )}
                  {msg.status !== 'ARCHIVED' && (
                    <button
                      type="button"
                      onClick={() =>
                        statusMutation.mutate({
                          id: msg.id,
                          status: 'ARCHIVED',
                        })
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-border-subtle text-xs hover:bg-bg-secondary"
                    >
                      <Archive className="w-3.5 h-3.5" />
                      <span>Archive</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(msg)}
                    className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                    aria-label="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <p className="text-sm text-text-primary whitespace-pre-wrap bg-bg-secondary/50 rounded-xl p-3.5">
                {msg.message}
              </p>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="ลบข้อความ"
        description={`ต้องการลบข้อความ "${deleteTarget?.subject ?? ''}" ใช่หรือไม่?`}
        isLoading={deleteMutation.isPending}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) deleteMutation.mutate(deleteTarget.id);
        }}
      />
    </div>
  );
}


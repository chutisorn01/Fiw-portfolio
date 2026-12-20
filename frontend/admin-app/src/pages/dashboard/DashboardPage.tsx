import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { apiClient } from '@/shared/api/axios';
import { ApiResponse } from '@/shared/types/api';
import { DashboardSummary } from '@/shared/types/models';
import { EmptyState, ErrorState, LoadingState } from '@/shared/ui/States';

export function DashboardPage() {
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['admin', 'dashboard'],
    queryFn: async () => {
      const res = await apiClient.get<ApiResponse<DashboardSummary>>(
        '/admin/dashboard',
      );
      return res.data.data;
    },
  });

  if (isLoading) return <LoadingState />;
  if (isError) {
    return (
      <ErrorState
        message={
          error instanceof Error ? error.message : 'โหลดข้อมูลแดชบอร์ดไม่สำเร็จ'
        }
        onRetry={() => void refetch()}
      />
    );
  }
  if (!data) return <EmptyState />;

  const statCards = [
    { label: 'Total Projects', value: data.stats.totalProjects },
    { label: 'Published', value: data.stats.publishedProjects },
    { label: 'Drafts', value: data.stats.draftProjects },
    { label: 'Categories', value: data.stats.categoriesCount },
    { label: 'Technologies', value: data.stats.technologiesCount },
    { label: 'Total Messages', value: data.stats.totalMessages },
    { label: 'Unread Messages', value: data.stats.unreadMessages },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Admin Dashboard
        </h1>
        <p className="text-sm text-text-secondary mt-1">
          ภาพรวมข้อมูลจริงจากฐานข้อมูล Portfolio CMS
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="rounded-2xl border border-border-subtle bg-bg-primary p-5 space-y-1"
          >
            <p className="text-xs font-medium text-text-secondary">
              {card.label}
            </p>
            <p className="text-2xl font-semibold tracking-tight">
              {card.value}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-2xl border border-border-subtle bg-bg-primary p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold">Recent Projects</h2>
            <Link
              to="/admin/projects"
              className="text-xs font-medium text-accent hover:underline"
            >
              จัดการทั้งหมด
            </Link>
          </div>
          {data.recentProjects.length === 0 ? (
            <EmptyState title="ยังไม่มีโปรเจกต์" />
          ) : (
            <ul className="divide-y divide-border-subtle">
              {data.recentProjects.map((project) => (
                <li
                  key={project.id}
                  className="py-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">
                      {project.nameEn}
                    </p>
                    <p className="text-xs text-text-secondary truncate">
                      /{project.slug}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                      project.visibility === 'PUBLISHED'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    {project.visibility}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-2xl border border-border-subtle bg-bg-primary p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold">Recent Messages</h2>
            <Link
              to="/admin/messages"
              className="text-xs font-medium text-accent hover:underline"
            >
              ดูข้อความทั้งหมด
            </Link>
          </div>
          {data.recentMessages.length === 0 ? (
            <EmptyState title="ยังไม่มีข้อความติดต่อ" />
          ) : (
            <ul className="divide-y divide-border-subtle">
              {data.recentMessages.map((msg) => (
                <li
                  key={msg.id}
                  className="py-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{msg.subject}</p>
                    <p className="text-xs text-text-secondary truncate">
                      {msg.name} ({msg.email})
                    </p>
                  </div>
                  <span className="shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-bg-secondary text-text-secondary">
                    {msg.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { apiClient } from '@/shared/api/axios';
import { DashboardPage } from './DashboardPage';

describe('DashboardPage', () => {
  it('renders dashboard statistics from API', async () => {
    vi.spyOn(apiClient, 'get').mockResolvedValueOnce({
      data: {
        success: true,
        message: 'OK',
        data: {
          stats: {
            totalProjects: 5,
            publishedProjects: 2,
            draftProjects: 3,
            categoriesCount: 5,
            technologiesCount: 4,
            totalMessages: 1,
            unreadMessages: 1,
          },
          recentProjects: [],
          recentMessages: [],
        },
        meta: null,
      },
    });

    const qc = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    render(
      <QueryClientProvider client={qc}>
        <MemoryRouter>
          <DashboardPage />
        </MemoryRouter>
      </QueryClientProvider>,
    );

    expect(await screen.findByText('Admin Dashboard')).toBeTruthy();
    expect(await screen.findByText('Total Projects')).toBeTruthy();
  });
});

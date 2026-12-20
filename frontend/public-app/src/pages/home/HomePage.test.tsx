import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { apiClient } from '@/shared/api/axios';
import { HomePage } from './HomePage';

describe('HomePage', () => {
  it('renders the hero headline and CTA links', () => {
    vi.spyOn(apiClient, 'get').mockResolvedValue({
      data: { success: true, message: 'OK', data: [], meta: null },
    });

    const qc = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    render(
      <QueryClientProvider client={qc}>
        <MemoryRouter initialEntries={['/en']}>
          <Routes>
            <Route path="/:lang" element={<HomePage />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>,
    );

    expect(
      screen.getByRole('heading', { level: 1 }).textContent,
    ).toContain('Transforming Ideas Into Digital Solutions.');
    expect(screen.getByText('View My Projects')).toBeTruthy();
  });
});

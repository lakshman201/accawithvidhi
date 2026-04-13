import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, type RenderOptions } from "@testing-library/react";
import type { ReactElement, ReactNode } from "react";
import { MemoryRouter } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import { ThemeProvider } from "@/hooks/useTheme";

export function createTestQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
}

type ProviderOpts = {
  initialEntries?: string[];
  queryClient?: QueryClient;
};

export function renderWithProviders(
  ui: ReactElement,
  options?: RenderOptions & ProviderOpts,
): ReturnType<typeof render> & { queryClient: QueryClient } {
  const { initialEntries = ["/"], queryClient: qc, ...renderOptions } = options ?? {};
  const queryClient = qc ?? createTestQueryClient();

  function Wrapper({ children }: { children: ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <AuthProvider>
            <MemoryRouter initialEntries={initialEntries}>{children}</MemoryRouter>
          </AuthProvider>
        </ThemeProvider>
      </QueryClientProvider>
    );
  }

  return {
    ...render(ui, { wrapper: Wrapper, ...renderOptions }),
    queryClient,
  };
}

/** For testing `App` which owns `BrowserRouter` — do not nest `MemoryRouter`. */
export function renderAppTree(ui: ReactElement, options?: Omit<RenderOptions, "wrapper">): ReturnType<typeof render> & {
  queryClient: QueryClient;
} {
  const queryClient = createTestQueryClient();
  function Wrapper({ children }: { children: ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <AuthProvider>{children}</AuthProvider>
        </ThemeProvider>
      </QueryClientProvider>
    );
  }
  return { ...render(ui, { wrapper: Wrapper, ...options }), queryClient };
}

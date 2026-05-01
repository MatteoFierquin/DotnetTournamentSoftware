import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 0,
      gcTime: 1000 * 60 * 5,
      retry: (failureCount, error: unknown) => {
        if (
          error instanceof Error &&
          "status" in error &&
          [401, 403, 404].includes((error as { status: number }).status)
        ) {
          return false;
        }

        return failureCount < 2;
      },
    },
  },
});

import { QueryClient } from '@tanstack/react-query'


export const queryClient = new QueryClient();
export const queryOptions = {
    defaultOptions: {
        queries: {
            staleTime: 1000 * 60 * 5,
            cacheTime: 1000 * 60 * 5,
            retry: 1,
            // refetchOnWindowFocus: false,
            // refetchOnMount: false,
            // refetchOnReconnect: false,
        },
    },
}
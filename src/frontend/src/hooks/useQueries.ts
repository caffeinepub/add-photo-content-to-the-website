import { useActor } from './useActor';

// This file is reserved for React Query hooks that interact with the backend.
// Since the backend is empty and all images are static assets,
// no backend queries are needed for this application.

export function useBackendQueries() {
  const { actor, isFetching } = useActor();
  
  // Placeholder for future backend integration
  return {
    actor,
    isFetching
  };
}

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { db } from '../db'
import { getLastPulledAt, pull, push, syncAll } from './syncEngine'

/** How many local changes are still waiting to reach the server. */
export function useOutboxCount() {
  return useQuery({
    queryKey: ['outboxCount'],
    queryFn: () => db.outbox.count(),
    refetchInterval: 5000,
  })
}

export function useLastPulledAt() {
  return useQuery({
    queryKey: ['lastPulledAt'],
    queryFn: getLastPulledAt,
  })
}

export function usePush() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: push,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['outboxCount'] }),
  })
}

export function usePull() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: pull,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['lastPulledAt'] }),
  })
}

/** Lets any component see a sync that another one started. */
export const SYNC_MUTATION_KEY = ['syncAll']

export function useSyncAll() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: SYNC_MUTATION_KEY,
    mutationFn: syncAll,
    onSuccess: () => queryClient.invalidateQueries(),
  })
}

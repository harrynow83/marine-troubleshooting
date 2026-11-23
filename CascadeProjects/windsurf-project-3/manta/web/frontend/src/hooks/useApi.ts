import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '../lib/api'
import type { Config } from '@manta/types'

export function useStatus() {
  return useQuery({
    queryKey: ['status'],
    queryFn: () => apiClient.getStatus(),
    refetchInterval: 1000, // Poll every second
  })
}

export function useConfig() {
  return useQuery({
    queryKey: ['config'],
    queryFn: () => apiClient.getConfig(),
  })
}

export function useUpdateConfig() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: (config: Config) => apiClient.updateConfig(config),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['config'] })
    },
  })
}

export function useMoveUp() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: () => apiClient.moveUp(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['status'] })
    },
  })
}

export function useMoveDown() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: () => apiClient.moveDown(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['status'] })
    },
  })
}

export function useStop() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: () => apiClient.stop(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['status'] })
    },
  })
}

export function useCalibrate() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: () => apiClient.calibrate(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['status'] })
    },
  })
}

export function useEvents(limit: number = 10) {
  return useQuery({
    queryKey: ['events', limit],
    queryFn: () => apiClient.getEvents(limit),
  })
}

export function useReboot() {
  return useMutation({
    mutationFn: () => apiClient.reboot(),
  })
}

export function useUpdate() {
  return useMutation({
    mutationFn: () => apiClient.update(),
  })
}

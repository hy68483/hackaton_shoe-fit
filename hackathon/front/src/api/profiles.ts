import { apiRequest } from './client'
import type { ApiResponse } from '../types/api'

export type FootProfileData = {
  foot_length_mm: number
  foot_width_mm: number
  foot_side?: string | null
  confidence: number | null
  measurement_id: string | null
  measured_at: string | null
}

export function getFootProfile(accessToken: string) {
  return apiRequest<ApiResponse<FootProfileData | null>>('/profiles/foot', {
    token: accessToken,
  })
}

export function applyFootProfile(
  accessToken: string,
  payload: {
    measurement_id?: string | null
    foot_length_mm: number
    foot_width_mm: number
    foot_side?: string | null
    confidence?: number | null
    measured_at?: string | null
  },
) {
  return apiRequest<ApiResponse<FootProfileData>>('/profiles/foot', {
    method: 'PUT',
    token: accessToken,
    body: JSON.stringify(payload),
  })
}

export function removeFootProfile(accessToken: string) {
  return apiRequest<ApiResponse<{ deleted: boolean }>>('/profiles/foot', {
    method: 'DELETE',
    token: accessToken,
  })
}

import { api } from '@/api/axios'
import type { PriorizacionItem } from '@/types'

export const priorizacionService = {
  async getPriorizacion(): Promise<PriorizacionItem[]> {
    const { data } = await api.get<PriorizacionItem[]>('/priorizacion')
    return data
  },

  async savePriorizacion(items: PriorizacionItem[]): Promise<void> {
    await api.put('/priorizacion', { items })
  },
}

import { api } from '@/api/axios'
import type { PaginatedResponse, Project, ProjectFilters } from '@/types'

export const projectService = {
  async getProjects(filters?: ProjectFilters): Promise<PaginatedResponse<Project>> {
    const { data } = await api.get<PaginatedResponse<Project>>('/proyectos', { params: filters })
    return data
  },

  async getProject(id: string): Promise<Project> {
    const { data } = await api.get<Project>(`/proyectos/${id}`)
    return data
  },

  async createProject(payload: Partial<Project>): Promise<Project> {
    const { data } = await api.post<Project>('/proyectos', payload)
    return data
  },

  async updateProject(id: string, payload: Partial<Project>): Promise<Project> {
    const { data } = await api.patch<Project>(`/proyectos/${id}`, payload)
    return data
  },

  async deleteProject(id: string): Promise<void> {
    await api.delete(`/proyectos/${id}`)
  },
}

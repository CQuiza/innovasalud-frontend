import api from './api'
import type { Course, CourseCreate, CourseListResponse, CourseUpdate } from '../types'

export const courseService = {
  list: async (params?: Record<string, unknown>): Promise<CourseListResponse> => {
    const { data } = await api.get<CourseListResponse>('/courses', { params })
    return data
  },

  getById: async (id: number): Promise<Course> => {
    const { data } = await api.get<Course>(`/courses/${id}`)
    return data
  },

  create: async (payload: CourseCreate): Promise<Course> => {
    const { data } = await api.post<Course>('/courses', payload)
    return data
  },

  update: async (id: number, payload: CourseUpdate): Promise<Course> => {
    const { data } = await api.patch<Course>(`/courses/${id}`, payload)
    return data
  },

  remove: async (id: number): Promise<void> => {
    await api.delete(`/courses/${id}`)
  },
}

export async function uploadCourseImage(courseId: number, file: File): Promise<Course> {
  const form = new FormData()
  form.append('file', file)
  const { data } = await api.post<Course>(`/courses/${courseId}/image`, form)
  return data
}

export async function deleteCourseImage(courseId: number): Promise<Course> {
  const { data } = await api.delete<Course>(`/courses/${courseId}/image`)
  return data
}

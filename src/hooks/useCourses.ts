import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { courseService, uploadCourseImage, deleteCourseImage } from '../services/courseService'
import type { CourseCreate, CourseUpdate } from '../types'

const QUERY_KEY = ['courses']

export function useCourses(params?: Record<string, unknown>) {
  return useQuery({
    queryKey: [...QUERY_KEY, params],
    queryFn: () => courseService.list(params),
  })
}

export function useCourse(id: number) {
  return useQuery({
    queryKey: [...QUERY_KEY, id],
    queryFn: () => courseService.getById(id),
    enabled: id > 0,
  })
}

export function useCreateCourse() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: CourseCreate) => courseService.create(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: QUERY_KEY }),
  })
}

export function useUpdateCourse(id: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: CourseUpdate) => courseService.update(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: QUERY_KEY }),
  })
}

export function useDeleteCourse() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => courseService.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: QUERY_KEY }),
  })
}

export function useUploadCourseImage() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ courseId, file }: { courseId: number; file: File }) => uploadCourseImage(courseId, file),
    onSuccess: (updated) => {
      qc.setQueryData(['courses', updated.id], updated)
      qc.invalidateQueries({ queryKey: QUERY_KEY })
    },
  })
}

export function useDeleteCourseImage() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (courseId: number) => deleteCourseImage(courseId),
    onSuccess: (updated) => {
      qc.setQueryData(['courses', updated.id], updated)
      qc.invalidateQueries({ queryKey: QUERY_KEY })
    },
  })
}

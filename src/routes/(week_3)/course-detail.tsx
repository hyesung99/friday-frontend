import { createFileRoute } from '@tanstack/react-router'
import { CourseDetailPage } from '@/pages/(week_3)/course-detail'

export const Route = createFileRoute('/(week_3)/course-detail')({
  component: CourseDetailPage,
})

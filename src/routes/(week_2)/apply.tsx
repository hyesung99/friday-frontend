import { createFileRoute } from '@tanstack/react-router'
import { CourseApplyForm } from '@/pages/(week_2)/apply'

export const Route = createFileRoute('/(week_2)/apply')({
  component: ApplyPage,
})

function ApplyPage() {
  return (
    <>
      <h1 style={{ textAlign: 'center', fontSize: 22, margin: '24px 0' }}>
        수강 신청 (안티 패턴 예시)
      </h1>
      <CourseApplyForm />
    </>
  )
}

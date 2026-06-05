import type { RecommendedCourse } from '@/api/mypage'

type Props = {
  courses?: RecommendedCourse[]
  count: number
}

export const RecommendedCourses = ({ courses, count }: Props) => {
  // 로딩/에러 상태를 받지 못한다 — courses 가 undefined 면(로딩 중·실패) 그냥 빈 목록
  return (
    <section className="mp-card">
      <h2 className="mp-section-title">추천 강의 ({count})</h2>
      <ul className="mp-list">
        {courses?.map((c) => (
          <li key={c.id} className="mp-course">
            <span className="mp-course-title">{c.title}</span>
            <span className="mp-course-reason">{c.reason}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

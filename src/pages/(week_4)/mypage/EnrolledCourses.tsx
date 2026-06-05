import type { EnrolledCourse } from '@/api/mypage'

type Props = {
  courses?: EnrolledCourse[]
  count: number
}

export const EnrolledCourses = ({ courses, count }: Props) => {
  return (
    <section className="mp-card">
      <h2 className="mp-section-title">수강 중인 강의 ({count})</h2>
      <ul className="mp-list">
        {courses?.map((c) => (
          <li key={c.id} className="mp-course">
            <span className="mp-course-title">{c.title}</span>
            <span className="mp-progress">{c.progress}%</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

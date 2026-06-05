import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Home,
})

const examples = [
  {
    to: '/apply',
    week: 'week_2',
    title: '수강 신청 폼',
    desc: '폼 / 상태 / 로직 안티 패턴',
  },
  {
    to: '/course-detail',
    week: 'week_3',
    title: '강의 상세 페이지',
    desc: '스타일링 / 디자인 시스템 안티 패턴',
  },
  {
    to: '/mypage',
    week: 'week_4',
    title: '마이페이지',
    desc: '데이터 패칭 / 비동기 안티 패턴',
  },
] as const

function Home() {
  return (
    <div
      style={{
        maxWidth: 640,
        margin: '0 auto',
        padding: 24,
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      <h1 style={{ fontSize: 24, margin: '8px 0 4px' }}>리팩토링 연습용 안티 패턴 모음</h1>
      <p style={{ color: '#666', marginTop: 0 }}>주차별 안티 패턴 예시를 골라 개선해보세요.</p>
      <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 12 }}>
        {examples.map((e) => (
          <li key={e.to}>
            <Link
              to={e.to}
              style={{
                display: 'block',
                padding: 16,
                border: '1px solid #eee',
                borderRadius: 12,
                textDecoration: 'none',
                color: 'inherit',
              }}
            >
              <span style={{ fontSize: 12, color: '#999' }}>{e.week}</span>
              <div style={{ fontSize: 18, fontWeight: 700 }}>{e.title}</div>
              <div style={{ color: '#666' }}>{e.desc}</div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

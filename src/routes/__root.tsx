import { createRootRoute, Link, Outlet } from '@tanstack/react-router'

export const Route = createRootRoute({
  component: RootLayout,
})

function RootLayout() {
  return (
    <div>
      <nav
        style={{
          display: 'flex',
          gap: 16,
          alignItems: 'center',
          padding: '12px 16px',
          borderBottom: '1px solid #eee',
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        }}
      >
        <Link to="/" style={{ fontWeight: 700 }}>
          friday-frontend
        </Link>
        <Link to="/apply" activeProps={{ style: { color: '#4c8bf5' } }}>
          week_2 · 수강 신청
        </Link>
        <Link to="/course-detail" activeProps={{ style: { color: '#4c8bf5' } }}>
          week_3 · 강의 상세
        </Link>
        <Link to="/mypage" activeProps={{ style: { color: '#4c8bf5' } }}>
          week_4 · 마이페이지
        </Link>
      </nav>
      <Outlet />
    </div>
  )
}

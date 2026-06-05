import { createFileRoute } from '@tanstack/react-router'
import { MyPage } from '@/pages/(week_4)/mypage'

export const Route = createFileRoute('/(week_4)/mypage')({
  component: MyPage,
})

// ⚠️ 리팩토링 연습용 안티 패턴 코드입니다. 그대로 두지 말고 개선해보세요.
import { useQuery } from '@tanstack/react-query'
import {
  getEnrolledCourses,
  getRecommendedCourses,
  getUserMeta,
} from '@/api/mypage'

export const useUserMeta = () =>
  useQuery({
    queryKey: ['userMeta'],
    queryFn: getUserMeta,
  })

// ❌ queryKey에 userId가 없다 → 다른 유저로 바뀌어도 같은 캐시 엔트리를 공유한다(캐시 충돌)
export const useEnrolledCourses = (userId?: string) =>
  useQuery({
    queryKey: ['enrolledCourses'],
    queryFn: () => getEnrolledCourses(userId!),
    enabled: !!userId,
  })

// ❌ isLoading / isError 를 통째로 버리고 .data?.context(본문)만 반환한다
//    → 호출부는 로딩/실패 상태를 알 수 없다(실패 mock 30%)
export const useRecommendedCourses = (courseIds?: number[]) =>
  useQuery({
    queryKey: ['recommendedCourses', courseIds],
    queryFn: () => getRecommendedCourses(courseIds!),
    enabled: !!courseIds,
  }).data?.context

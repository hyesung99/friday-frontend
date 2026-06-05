// ⚠️ 리팩토링 연습용 안티 패턴 코드입니다. 그대로 두지 말고 개선해보세요.
import { useEffect, useState } from 'react'
import {
  useEnrolledCourses,
  useRecommendedCourses,
  useUserMeta,
} from './queries'
import { ProfileSummary } from './ProfileSummary'
import { EnrolledCourses } from './EnrolledCourses'
import { RecommendedCourses } from './RecommendedCourses'
import './mypage.css'

export const MyPage = () => {
  // 1) 워터폴: userMeta → enrolled(enabled: userId) → recommended(enabled: courseIds)
  //    userMeta 와 enrolled 는 서로 독립이라 병렬 가능한데 userId 로 묶어 직렬화했다.
  const userMeta = useUserMeta()
  const enrolled = useEnrolledCourses(userMeta.data?.userId)
  const courseIds = enrolled.data?.map((c) => c.id)
  const recommended = useRecommendedCourses(courseIds)

  // 2) 서버 상태를 useState 로 복제. effect 두 개가 stale 한 counts 를 spread 해서 서로 덮어쓴다.
  const [counts, setCounts] = useState({ enrolled: 0, recommended: 0 })
  useEffect(() => {
    if (enrolled.isFetched) {
      setCounts({ ...counts, enrolled: enrolled.data?.length ?? 0 })
    }
  }, [enrolled.isFetched])
  useEffect(() => {
    if (recommended) {
      setCounts({ ...counts, recommended: recommended.length })
    }
  }, [recommended])

  return (
    <div className="mp-page">
      <h1 className="mp-title">마이페이지</h1>

      <ProfileSummary
        name={userMeta.data?.name}
        point={userMeta.data?.point}
        couponCount={userMeta.data?.couponCount}
        voucherCount={userMeta.data?.voucherCount}
      />

      <EnrolledCourses courses={enrolled.data} count={counts.enrolled} />

      {/* 4) recommended 는 배열만 받는다 — 로딩/에러 상태가 없어 실패하면 그냥 빈 화면 */}
      <RecommendedCourses courses={recommended} count={counts.recommended} />
    </div>
  )
}

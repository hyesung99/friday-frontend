export type UserMeta = {
  userId: string
  name: string
  point: number
  couponCount: number
  voucherCount: number
}

export type EnrolledCourse = {
  id: number
  title: string
  progress: number // 0~100
}

export type RecommendedCourse = {
  id: number
  title: string
  reason: string
}

const delay = <T>(value: T, ms = 700): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms))

export const getUserMeta = (): Promise<UserMeta> =>
  delay({
    userId: 'u-1024',
    name: '김프라이데이',
    point: 12000,
    couponCount: 3,
    voucherCount: 1,
  })

export const getEnrolledCourses = (_userId: string): Promise<EnrolledCourse[]> =>
  delay([
    { id: 101, title: '왕초보를 위한 웹개발 종합반', progress: 64 },
    { id: 102, title: '알고리즘 입문', progress: 12 },
  ])

// 의존성(courseIds) + 간헐 실패 — '에러 버리기' 안티패턴이 드러나는 지점
export const getRecommendedCourses = (
  _courseIds: number[],
): Promise<{ ok: boolean; context: RecommendedCourse[] }> =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.3) {
        reject(new Error('추천 강의를 불러오지 못했어요.'))
        return
      }
      resolve({
        ok: true,
        context: [
          { id: 201, title: 'React 마스터반', reason: '웹개발 수강 기반 추천' },
          { id: 202, title: 'SQL 데이터 분석 입문', reason: '알고리즘 수강 기반 추천' },
        ],
      })
    }, 700)
  })

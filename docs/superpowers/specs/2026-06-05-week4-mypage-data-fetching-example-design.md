# week_4 — 마이페이지 데이터 패칭 안티패턴 예제 설계

> 작성일: 2026-06-05
> 목적: 개발팀 주간 리팩토링 세션용 안티패턴 예제(week_4). 테마는 **데이터 패칭 / 비동기 (TanStack Query)**.
> 출처: `scc-frontend` 실제 코드에서 관찰한 데이터 패칭 안티패턴을 강의 플랫폼 마이페이지 픽션으로 재구성.

## 1. 개요

- **도메인:** 강의 플랫폼 마이페이지
- **테마 흐름:** week_2(폼/상태/로직) → week_3(스타일링/디자인 시스템) → **week_4(데이터 패칭/비동기)**
- **형태:** 단일 페이지, 세로 섹션 3개 — 프로필 요약 / 수강 중인 강의 / 추천 강의
- **스택:** 기존(React 19 + Vite + TanStack Router + @tanstack/react-query + axios). **신규 의존성 없음.**
- **백엔드:** 없음. mock 함수가 `Promise` + `setTimeout`으로 지연·간헐적 실패를 흉내냄. axios는 사용하지 않음.
- **밀도:** 큰 안티패턴 주제 4가지. 한 세션(60분 이내) 분량.

## 2. 시나리오

마이페이지 진입 시 3가지를 불러온다.

1. **프로필 요약** — 포인트 / 쿠폰 / 수강권 개수 (`getUserMeta`)
2. **수강 중인 강의** — 내 강의 목록 (`getEnrolledCourses`)
3. **추천 강의** — 수강 중인 강의 ID 기반 추천 (`getRecommendedCourses`)

각 mock은 `setTimeout(~700ms)`. 추천은 수강 강의 결과에 의존하므로 워터폴(직렬 ~2.1s)이 눈에 보인다. 하나는 간헐적으로 실패해 "에러 버리기" 안티패턴이 드러난다.

## 3. 의도적으로 심는 안티패턴 4가지

### 3-1. 워터폴 (직렬 의존 fetch)

`useUserMeta` → `useEnrolledCourses(enabled: !!userId)` → `useRecommendedCourses(enabled: !!courseIds)` 가 직렬 체인을 이룬다.

```tsx
const userMeta = useUserMeta();                                  // 1
const enrolled = useEnrolledCourses(userMeta.data?.userId);      // 2 (enabled: !!userId)
const courseIds = enrolled.data?.map((c) => c.id);
const recommended = useRecommendedCourses(courseIds);            // 3 (enabled: !!courseIds)
```

- **문제:** `userMeta`(프로필)와 `enrolled`(수강강의)는 서로 독립이라 병렬 가능한데, `userId`로 묶어 직렬화. 페이지 전체 로딩이 3개 지연의 합(~2.1s)이 됨.
- **출처:** `scc-frontend` `pdp.hooks.ts:executeKdcPayment`(mutation→refetch→navigate), `PostDetail.tsx`의 enabled 체인.
- **정답 방향:** 독립 쿼리는 병렬로(`useQueries` 또는 동시 호출), 진짜 의존하는 추천만 `enabled`로 직렬. 또는 userId를 인증 컨텍스트에서 즉시 확보.

### 3-2. 서버 상태를 `useState`로 복제

쿼리 `data`를 `useEffect`로 지역 state에 미러링한다.

```tsx
const [counts, setCounts] = useState({ enrolled: 0, recommended: 0 });

useEffect(() => {
  if (enrolled.isSuccess && recommended.isSuccess) {
    setCounts({
      enrolled: enrolled.data.length,
      recommended: recommended.data.length,
    });
  }
}, [enrolled.isSuccess, recommended.isSuccess]);  // deps 누락 + 한 프레임 늦음
```

- **문제:** 서버 상태(진실의 원천)를 지역 state로 복제 → 두 개의 진실, deps 누락, commit 후 1프레임 늦은 값. `enrolled.data.length`로 직접 파생하면 끝날 일.
- **출처:** `scc-frontend` `ListTemplate.tsx:totalCounts`, `home/hooks.ts:useInitialSize`, `community/Q_Q/hooks.ts:useGetFastqnaCourseTitles`.
- **정답 방향:** `const enrolledCount = enrolled.data?.length ?? 0` 처럼 렌더 중 파생. state·effect 제거.

### 3-3. 쿼리 키 의존성 누락

```ts
export const useEnrolledCourses = (userId?: string) =>
  useQuery({
    queryKey: ['enrolledCourses'],            // ❌ userId 빠짐
    queryFn: () => getEnrolledCourses(userId!),
    enabled: !!userId,
  });
```

- **문제:** 키에 `userId`가 없어 유저가 바뀌어도 같은 캐시 엔트리를 공유 → 다른 유저 데이터가 노출되거나 refetch가 안 됨. 캐시 충돌 버그.
- **출처:** `scc-frontend` `useBrowserQuery.tsx:useMyActivityQuery`(`['myActivity', targetChannel]` — userId 누락).
- **정답 방향:** `queryKey: ['enrolledCourses', userId]`. 키 팩토리 도입 검토.

### 3-4. 에러·로딩 버리기

커스텀 훅이 `useQuery(...)`의 상태를 버리고 데이터 본문만 꺼내 반환한다.

```ts
export const useRecommendedCourses = (courseIds?: number[]) =>
  useQuery({
    queryKey: ['recommendedCourses', courseIds],
    queryFn: () => getRecommendedCourses(courseIds!),
    enabled: !!courseIds,
  }).data?.context;                           // ❌ isLoading / isError 통째로 버림
```

컴포넌트는 반환된 배열만 받아 `isLoading`/`isError`를 볼 수 없다. 로딩 중엔 `undefined`라 빈 화면, 실패해도 사용자에게 알릴 길이 없음(추천 mock은 간헐 실패).

- **출처:** `scc-frontend` `fastqna.ts:usePost`(`useQuery(...).data?.data`), `useCommunityUser`(생 axios 응답 반환).
- **정답 방향:** 훅은 `useQuery` 결과 객체를 그대로 반환하고, 컴포넌트가 `isLoading`/`isError`/`data`를 분기. 로딩 스켈레톤·에러 폴백 표시.

## 4. 파일 구조 (week_2/week_3 컨벤션)

```
src/
├── api/
│   └── mypage.ts                       # mock getUserMeta / getEnrolledCourses / getRecommendedCourses
├── pages/(week_4)/mypage/
│   ├── index.tsx                       # MyPage 메인 — 워터폴 오케스트레이션 + counts useState 복제
│   ├── queries.ts                      # 안티패턴 커스텀 훅 (키 누락 + 에러 버리기)
│   ├── ProfileSummary.tsx              # userMeta 카드
│   ├── EnrolledCourses.tsx             # 수강 중인 강의
│   ├── RecommendedCourses.tsx          # 추천 강의
│   └── mypage.css
├── routes/(week_4)/
│   └── mypage.tsx                      # createFileRoute('/(week_4)/mypage')
├── routes/__root.tsx                   # nav 링크 추가 "week_4 · 마이페이지"
└── routes/index.tsx                    # examples 목록에 항목 추가
```

`src/routeTree.gen.ts`는 TanStack Router Vite 플러그인이 dev 실행 시 자동 재생성한다(수동 편집 불필요). 빌드 검증 단계에서 생성 여부 확인.

최상단 주석 한 줄(week_2/3과 동일):

```tsx
// ⚠️ 리팩토링 연습용 안티 패턴 코드입니다. 그대로 두지 말고 개선해보세요.
```

## 5. Mock API 설계 (`src/api/mypage.ts`)

```ts
export type UserMeta = {
  userId: string;
  name: string;
  point: number;
  couponCount: number;
  voucherCount: number;
};

export type EnrolledCourse = {
  id: number;
  title: string;
  progress: number; // 0~100
};

export type RecommendedCourse = {
  id: number;
  title: string;
  reason: string;
};

const delay = <T>(value: T, ms = 700): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));

export const getUserMeta = (): Promise<UserMeta> =>
  delay({ userId: 'u-1024', name: '김프라이데이', point: 12000, couponCount: 3, voucherCount: 1 });

export const getEnrolledCourses = (userId: string): Promise<EnrolledCourse[]> =>
  delay([
    { id: 101, title: '왕초보 웹개발 종합반', progress: 64 },
    { id: 102, title: '알고리즘 입문', progress: 12 },
  ]);

// 의존성 + 간헐 실패 — '에러 버리기' 안티패턴이 드러나는 지점
export const getRecommendedCourses = (
  courseIds: number[],
): Promise<{ ok: boolean; context: RecommendedCourse[] }> =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.3) {
        reject(new Error('추천 강의를 불러오지 못했어요.'));
        return;
      }
      resolve({
        ok: true,
        context: [
          { id: 201, title: 'React 마스터반', reason: '웹개발 수강 기반 추천' },
          { id: 202, title: 'SQL 데이터 분석', reason: '알고리즘 수강 기반 추천' },
        ],
      });
    }, 700);
  });
```

- 추천 응답을 `{ ok, context }` 래퍼로 둬서 3-4의 `.data?.context` 안티패턴이 자연스럽게 성립.
- 실제 axios 호출 없음. queryFn이 이 mock 함수를 호출.

## 6. 데이터 흐름 (안티패턴 의도 그대로)

1. `MyPage`가 `useUserMeta()` 호출 → `userMeta.data?.userId` 확보.
2. `useEnrolledCourses(userId)` (`enabled: !!userId`, 키에 userId 누락) → 수강강의.
3. `enrolled.data?.map(c => c.id)`로 courseIds 계산.
4. `useRecommendedCourses(courseIds)` (`enabled: !!courseIds`, 결과에서 `.data?.context`만 반환) → 추천.
5. `useEffect`로 `enrolled`/`recommended` 성공 시 `counts`를 setState 복제.
6. 각 섹션 컴포넌트가 렌더. `RecommendedCourses`는 로딩/에러 상태를 받지 못해 실패 시 빈 화면.

## 7. 라우팅 진입점

- `src/routes/(week_4)/mypage.tsx`: `createFileRoute('/(week_4)/mypage')({ component: MyPage })`.
- `__root.tsx` nav에 `<Link to="/mypage">week_4 · 마이페이지</Link>` 추가.
- `index.tsx` examples 배열에 `{ to: '/mypage', week: 'week_4', title: '마이페이지', desc: '데이터 패칭 / 비동기 안티 패턴' }` 추가.

## 8. 동작 확인

```
pnpm install
pnpm dev
```

`/mypage` 접속.

- 페이지 로딩이 ~2.1s(직렬 워터폴)인지 확인 — 네트워크/렌더 타이밍으로 체감.
- 추천 섹션이 간헐적으로 빈 화면(실패 시) — 에러 핸들링 부재 확인.
- 수강/추천 개수가 한 박자 늦게 채워짐 — useState 복제 확인.
- `pnpm build`로 타입/빌드 통과 확인.

## 9. Out of scope

- 라우팅 외 다른 페이지, 다단계 흐름
- 인증/로그인 실제 구현 (userId는 mock에서 옴)
- 실제 API / axios 호출
- E2E·단위 테스트
- 반응형·접근성·다국어 디테일
- 디자인 시스템 통합(`@teamsparta/stack-*`)

이번 세션 목표는 데이터 패칭 안티패턴 4가지의 명료한 토론이므로 위 항목은 의도적으로 제외.

## 10. 리팩토링 가이드 (참고용, 코드엔 미포함)

세션 진행자가 동료들과 도달했으면 하는 종착점:

1. 독립 쿼리 병렬화 — 워터폴 해소(`useQueries`/동시 호출), 추천만 `enabled` 의존.
2. `counts` state·effect 제거 → `enrolled.data?.length`로 렌더 중 파생.
3. 쿼리 키에 `userId` 포함 → 캐시 충돌 해소, 키 팩토리 검토.
4. 커스텀 훅이 `useQuery` 결과를 그대로 반환 → 컴포넌트에서 `isLoading`/`isError` 분기, 로딩 스켈레톤·에러 폴백.

# Course Apply Form — 리팩토링 예제 설계

> 작성일: 2026-05-22
> 목적: 개발팀 주간 리팩토링 세션용 안티패턴 예제 코드. 지난주 `pages/recommend` 예제를 폼 도메인 새 예제로 교체한다.

## 1. 개요

`friday-frontend` 프로젝트의 `src/pages/recommend/*`(지난주 예제)를 새 폼 예시로 **교체**한다.

- **도메인:** 수강 신청 폼
- **형태:** 단일 페이지, 세로 섹션 3개(강의 선택 / 약관 동의 / 결제 정보) + 신청 버튼
- **스택:** 기존(React 19 + Vite 8 + TanStack Query + axios + jotai) + `react-hook-form` + `zod` 신규 추가
- **백엔드:** 없음. mock `postApply` 함수가 `Promise` + `setTimeout`으로 응답을 흉내냄.
- **출처:** `scc-frontend` 실제 폼 코드(`EventForm.tsx`, `pages/site/repromise.tsx`)에서 관찰한 안티패턴을 픽션 시나리오로 재구성.
- **밀도:** 큰 안티패턴 주제 4가지 (Approach 1 균형형).

## 2. 시나리오

사용자는 다음 흐름을 거친다.

1. 강의 3개 중 1개 선택 (라디오)
2. 약관 3개 동의 — 필수 2개 + 선택 1개
3. 이름·휴대폰 입력
4. "신청하기" 클릭
5. 약 800ms 후 응답 — 85% 성공(성공 모달 표시), 15% 실패(`alert`)

## 3. 의도적으로 심는 안티패턴 4가지

### 3-1. `useEffect`로 mutation 성공 사이드이펙트 처리

```tsx
const apply = useMutation({ mutationFn: postApply });

useEffect(() => {
  if (apply.isSuccess) {
    setIsSuccessModalOpen(true);
    queryClient.invalidateQueries({ queryKey: ['user', 'orders'] });
    // analytics.track('apply_success');
  }
}, [apply.isSuccess]);
```

- **문제:** `useMutation`은 이미 `onSuccess` 콜백을 제공하는데 `isSuccess`를 watch하는 `useEffect`로 우회. side effect가 commit 후로 1프레임 늦어지고, deps에 `setIsSuccessModalOpen` 누락 등 흔한 실수가 따라옴.
- **정답 방향:** `useMutation({ onSuccess: ... })`로 옮긴다.

### 3-2. `jotai`로 cross-component 통신

한 페이지 안에서 다음 atom을 두고 자식 컴포넌트끼리 atom으로 주고받는다.

- `selectedCourseAtom: Atom<string | null>` — `CourseSelectSection`이 write, `PriceSummary`가 read
- `totalPriceAtom: Atom<number>` — `PriceSummary`가 write, `ApplyButton`이 read
- `isSuccessModalOpenAtom: Atom<boolean>` — form이 write, `SuccessModal`이 read

- **문제:** 같은 페이지 내부에서 react-hook-form `watch()` + 지역 state로 충분히 해결되는 통신을 전역 atom으로 분산. atom 라이프사이클이 페이지 unmount와 어긋나 다음 진입 시 상태 새는 버그까지 자연스럽게 따라붙음.
- **정답 방향:** atom 제거, `watch('courseId')` + 지역 derived 값.

### 3-3. `any` 타입 register prop drilling

```tsx
// pages/apply/index.tsx
<CourseSelectSection register={register} errors={errors} watch={watch} />
<AgreementSection register={register} errors={errors} />
<PaymentInfoSection register={register} errors={errors} />
```

각 자식 시그니처:

```tsx
type Props = { register: any; errors: any; watch?: any };
```

- **문제:** 타입 안전성 0. 어느 자식이 어떤 필드를 register하는지 grep으로만 추적 가능. 자식 내부에서 `register('phone')`처럼 문자열로 필드명 박혀 있어 schema와 분리됨.
- **정답 방향:** `FormProvider` + `useFormContext<ApplyForm>()`로 타입 살리기, 또는 controlled subform 패턴.

### 3-4. zod schema 빈 검증 + `onSubmit` 안에서 재검증

```ts
const schema = z.object({
  courseId: z.string(),
  name: z.string(),
  phone: z.string(),
  agreeService: z.boolean(),
  agreePrivacy: z.boolean(),
  agreeMarketing: z.boolean(),
});
```

```tsx
const onSubmit = (data: ApplyForm) => {
  if (!data.courseId) { alert('강의를 선택하세요'); return; }
  if (data.name.length < 2) { alert('이름은 2자 이상'); return; }
  if (!/^01[0-9]{8,9}$/.test(data.phone)) { alert('휴대폰 형식이 올바르지 않습니다'); return; }
  if (!data.agreeService || !data.agreePrivacy) { alert('필수 약관에 동의해주세요'); return; }
  apply.mutate(data);
};
```

추가로 자식 컴포넌트들은 `errors`를 prop으로 받지만 **화면에 표시하지 않는다** (주석 처리 흔적 남김).

- **문제:** schema가 진실의 단일 출처가 아니라 빈 껍데기. 검증 로직이 onSubmit에 박혀 있어 입력 도중 피드백이 없고, `alert`으로 한 번에 하나씩만 알려줌. `errors`는 받기만 하고 안 쓰임.
- **정답 방향:** schema에 검증 위임(`z.string().min(2)`, `.regex(...)`, `.refine(...)`), `<FieldError name="..." />` 컴포넌트로 인라인 표시, `mode: 'onBlur'` 등 UX 모드 검토.

## 4. 파일 구조

```
src/
├── api/
│   └── apply.ts                            # mock postApply
├── pages/apply/
│   ├── index.tsx                           # CourseApplyForm (메인, ~150 라인)
│   ├── CourseSelectSection.tsx             # register prop drilling
│   ├── AgreementSection.tsx                # register prop drilling
│   ├── PaymentInfoSection.tsx              # register prop drilling
│   ├── PriceSummary.tsx                    # jotai atom 읽기/쓰기
│   ├── SuccessModal.tsx                    # isSuccessModalOpenAtom 구독
│   └── index.css
├── stores/
│   └── apply.ts                            # selectedCourseAtom, totalPriceAtom, isSuccessModalOpenAtom
├── components/atoms/
│   ├── Button.tsx                          # 재사용 (수정 없음)
│   └── Card.tsx                            # 재사용 (수정 없음)
└── App.tsx                                 # 라우팅 진입점만 새 페이지로 교체
```

각 자식 섹션 컴포넌트는 50~80 라인, 메인 폼은 ~150 라인 목표. 의도된 코드 냄새가 충분히 드러나되 한 세션(60분 이내)에 다 읽을 수 있는 분량.

## 5. 기존 파일 정리 (삭제)

| 경로 | 비고 |
| --- | --- |
| `src/pages/recommend/index.tsx` | 지난주 예제 |
| `src/pages/recommend/index.css` | 지난주 예제 |
| `src/components/atoms/InView.tsx` | recommend 전용 |
| `src/components/atoms/OnboardingTooltip.tsx` | recommend 전용 |
| `src/stores/onboarding.ts` | 사용 없음 |
| `src/utils/cookie.ts` | recommend 전용 |
| `public/checked.png` | recommend 전용 자산 |
| `public/loading.png` | recommend 전용 자산 |

`Button.tsx`, `Card.tsx`는 그대로 재사용.

> 지난주 예제를 보존하고 싶다면 git 히스토리(`433cf41`)에서 언제든 살릴 수 있다.

## 6. 의존성 추가

```
pnpm add react-hook-form zod @hookform/resolvers
```

기존 `html-react-parser`는 더 이상 쓰지 않으므로 제거.

```
pnpm remove html-react-parser
```

## 7. Mock API 설계

`src/api/apply.ts`:

```ts
export type ApplyRequest = {
  courseId: string;
  name: string;
  phone: string;
  agreeService: boolean;
  agreePrivacy: boolean;
  agreeMarketing: boolean;
};

export type ApplyResponse = {
  orderId: string;
};

export const postApply = (data: ApplyRequest): Promise<ApplyResponse> =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.85) {
        resolve({ orderId: `ORD-${Date.now()}` });
      } else {
        reject(new Error('일시적인 오류가 발생했어요. 다시 시도해주세요.'));
      }
    }, 800);
  });
```

- 실제 axios 호출 없음. `useMutation`은 그대로 사용.
- 실패 케이스(15%)에서도 동작 확인 가능.

## 8. 강의 카탈로그 (mock 데이터)

페이지 내부 상수로 둔다.

```ts
const COURSES = [
  { id: 'web-basic', title: '웹개발 입문반', price: 198000 },
  { id: 'algo-advanced', title: '알고리즘 심화반', price: 320000 },
  { id: 'react-master', title: 'React 마스터반', price: 450000 },
];
```

## 9. 데이터 흐름 (안티패턴 의도 그대로)

1. `CourseApplyForm`이 `useForm<ApplyForm>({ resolver: zodResolver(schema), mode: 'all' })` 호출.
2. `register`, `errors`, `watch`를 자식 3개에 `any` prop으로 흘림.
3. `CourseSelectSection`이 라디오 선택을 register함과 동시에 `useEffect`로 `selectedCourseAtom`에 미러링.
4. `PriceSummary`가 `selectedCourseAtom` 읽고 `COURSES`에서 가격 lookup → `totalPriceAtom`에 setter로 저장.
5. `onSubmit`에서 if문 4~5개로 재검증, 실패 시 `alert` 후 return.
6. `apply.mutate(data)` 호출.
7. `apply.isSuccess`를 watch하는 `useEffect`에서 `setIsSuccessModalOpen(true)` + `queryClient.invalidateQueries`.
8. `SuccessModal`이 `isSuccessModalOpenAtom` 구독하여 렌더.

## 10. App.tsx 진입점

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { CourseApplyForm } from '@/pages/apply';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <h1>수강 신청 (안티 패턴 예시)</h1>
      <CourseApplyForm />
    </QueryClientProvider>
  );
}

export default App;
```

기존 `mockItems` prop drilling은 제거. `CourseApplyForm`은 props 없이 자체 mock 카탈로그 사용.

## 11. 동작 확인

```
pnpm install
pnpm dev
```

`http://localhost:5173` 접속.

- 빈 값으로 신청 → `alert` 발생(빈 schema 우회한 onSubmit 재검증 동작 확인).
- 정상 입력 후 신청 → 800ms 후 성공 모달 (확률 85%).
- 실패 시 `alert` 메시지 노출.

## 12. 의도적으로 **포함하지 않은** 것 (Out of scope)

- 라우팅 (단일 페이지)
- 다단계 step 전환
- 비동기 검증(이메일/닉네임 중복 확인 등)
- 결제 PG 연동
- 인증/로그인 흐름
- E2E 또는 단위 테스트
- 다국어, 접근성, 반응형 디테일
- 디자인 시스템 통합 (`@teamsparta/stack-*`)

이번 세션은 안티패턴 4가지의 명료한 토론이 목표이므로 위 항목들은 의도적으로 제외한다.

## 13. 리팩토링 가이드 (참고용, 코드에는 포함하지 않음)

세션 진행자가 동료들과 도달했으면 하는 종착점:

1. `onSuccess`로 옮기고 `useEffect` 제거.
2. jotai atom 전부 제거, `watch('courseId')` + 지역 derived.
3. `FormProvider` + `useFormContext<ApplyForm>()`로 타입 회복.
4. zod schema에 검증 위임 + `<FieldError name="..." />` 컴포넌트 도입.

코드 최상단 주석은 지난주처럼 한 줄만:

```tsx
// ⚠️ 리팩토링 연습용 안티 패턴 코드입니다. 그대로 두지 말고 개선해보세요.
```

import { z } from 'zod';

export const applyFormSchema = z.object({
  courseId: z.string().min(1, '강의를 선택하세요'),
  name: z.string().trim().min(2, '이름은 2자 이상 입력해주세요'),
  phone: z.string().regex(/^01[0-9]{8,9}$/, '휴대폰 형식이 올바르지 않습니다'),
  agreeService: z.boolean().refine((value) => value, {
    message: '서비스 이용약관에 동의해주세요',
  }),
  agreePrivacy: z.boolean().refine((value) => value, {
    message: '개인정보 수집·이용에 동의해주세요',
  }),
  agreeMarketing: z.boolean(),
});

// ⚠️ 리팩토링 연습용 안티 패턴 코드입니다. 그대로 두지 말고 개선해보세요.
// pages/apply/index.tsx
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAtom } from 'jotai';
import { Button } from '@/components/atoms/Button';
import { postApply } from '@/api/apply';
import { isSuccessModalOpenAtom } from '@/stores/apply';
import { CourseSelectSection } from './CourseSelectSection';
import { AgreementSection } from './AgreementSection';
import { PaymentInfoSection } from './PaymentInfoSection';
import { PriceSummary } from './PriceSummary';
import { SuccessModal } from './SuccessModal';
import './index.css';

const schema = z.object({
  courseId: z.string(),
  name: z.string(),
  phone: z.string(),
  agreeService: z.boolean(),
  agreePrivacy: z.boolean(),
  agreeMarketing: z.boolean(),
});

type ApplyForm = z.infer<typeof schema>;

export const CourseApplyForm = () => {
  const queryClient = useQueryClient();
  const [, setIsSuccessModalOpen] = useAtom(isSuccessModalOpenAtom);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ApplyForm>({
    resolver: zodResolver(schema),
    mode: 'all',
    defaultValues: {
      courseId: '',
      name: '',
      phone: '',
      agreeService: false,
      agreePrivacy: false,
      agreeMarketing: false,
    },
  });

  const apply = useMutation({
    mutationFn: postApply,
    onError: (error: Error) => {
      alert(error.message);
    },
  });

  useEffect(() => {
    if (apply.isSuccess) {
      setIsSuccessModalOpen(true);
      queryClient.invalidateQueries({ queryKey: ['user', 'orders'] });
      // analytics.track('apply_success');
    }
  }, [apply.isSuccess]);

  const onSubmit = (data: ApplyForm) => {
    if (!data.courseId) {
      alert('강의를 선택하세요');
      return;
    }
    if (data.name.length < 2) {
      alert('이름은 2자 이상 입력해주세요');
      return;
    }
    if (!/^01[0-9]{8,9}$/.test(data.phone)) {
      alert('휴대폰 형식이 올바르지 않습니다');
      return;
    }
    if (!data.agreeService || !data.agreePrivacy) {
      alert('필수 약관에 동의해주세요');
      return;
    }
    apply.mutate(data);
  };

  return (
    <div className="apply-page">
      <form onSubmit={handleSubmit(onSubmit)}>
        <CourseSelectSection register={register} errors={errors} watch={watch} />
        <AgreementSection register={register} errors={errors} />
        <PaymentInfoSection register={register} errors={errors} />
        <PriceSummary />
        <div className="apply-submit-wrap">
          <Button type="submit" disabled={apply.isPending}>
            {apply.isPending ? '신청 중...' : '신청하기'}
          </Button>
        </div>
      </form>
      <SuccessModal />
    </div>
  );
};

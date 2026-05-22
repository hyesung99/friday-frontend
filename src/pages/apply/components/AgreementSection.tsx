import { useFormContext } from 'react-hook-form';
import { Card } from '@/components/atoms/Card';
import { FieldError } from './FieldError';
import type { ApplyForm } from '../types';

export const AgreementSection = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext<ApplyForm>();

  return (
    <section className="apply-section">
      <h2>2. 약관 동의</h2>
      <Card>
        <label className="apply-check-row">
          <input type="checkbox" {...register('agreeService')} />
          <span>(필수) 서비스 이용약관에 동의합니다</span>
        </label>
        <FieldError message={errors.agreeService?.message} />
        <label className="apply-check-row">
          <input type="checkbox" {...register('agreePrivacy')} />
          <span>(필수) 개인정보 수집·이용에 동의합니다</span>
        </label>
        <FieldError message={errors.agreePrivacy?.message} />
        <label className="apply-check-row">
          <input type="checkbox" {...register('agreeMarketing')} />
          <span>(선택) 마케팅 정보 수신에 동의합니다</span>
        </label>
      </Card>
    </section>
  );
};

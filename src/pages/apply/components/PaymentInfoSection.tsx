import { useFormContext } from 'react-hook-form';
import { Card } from '@/components/atoms/Card';
import { FieldError } from './FieldError';
import type { ApplyForm } from '../types';

export const PaymentInfoSection = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext<ApplyForm>();

  return (
    <section className="apply-section">
      <h2>3. 결제 정보</h2>
      <Card>
        <div className="apply-field-stack">
          <input
            className="apply-input"
            placeholder="이름을 실명으로 입력해주세요"
            {...register('name')}
          />
          <FieldError message={errors.name?.message} />
          <input
            className="apply-input"
            placeholder="휴대폰 번호 ('-' 없이 입력)"
            {...register('phone')}
          />
          <FieldError message={errors.phone?.message} />
        </div>
      </Card>
    </section>
  );
};

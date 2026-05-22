import { Card } from '@/components/atoms/Card';

type Props = {
  register: any;
  errors: any;
};

export const PaymentInfoSection = ({ register, errors }: Props) => {
  return (
    <section className="apply-section">
      <h2>3. 결제 정보</h2>
      <Card>
        <input
          className="apply-input"
          placeholder="이름을 실명으로 입력해주세요"
          {...register('name')}
        />
        <div style={{ height: 8 }} />
        <input
          className="apply-input"
          placeholder="휴대폰 번호 ('-' 없이 입력)"
          {...register('phone')}
        />
        {/* {errors.phone && <p>{errors.phone.message}</p>} */}
      </Card>
    </section>
  );
};

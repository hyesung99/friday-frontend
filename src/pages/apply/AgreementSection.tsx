import { Card } from '@/components/atoms/Card';

type Props = {
  register: any;
  errors: any;
};

export const AgreementSection = ({ register, errors }: Props) => {
  return (
    <section className="apply-section">
      <h2>2. 약관 동의</h2>
      <Card>
        <label className="apply-check-row">
          <input type="checkbox" {...register('agreeService')} />
          <span>(필수) 서비스 이용약관에 동의합니다</span>
        </label>
        <label className="apply-check-row">
          <input type="checkbox" {...register('agreePrivacy')} />
          <span>(필수) 개인정보 수집·이용에 동의합니다</span>
        </label>
        <label className="apply-check-row">
          <input type="checkbox" {...register('agreeMarketing')} />
          <span>(선택) 마케팅 정보 수신에 동의합니다</span>
        </label>
        {/* {errors.agreeService && <p>{errors.agreeService.message}</p>} */}
      </Card>
    </section>
  );
};

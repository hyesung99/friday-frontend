import { FormProvider } from 'react-hook-form';
import { Button } from '@/components/atoms/Button';
import {
  AgreementSection,
  CourseSelectSection,
  PaymentInfoSection,
  PriceSummary,
  SuccessModal,
} from './components';
import { useCourseApplyForm } from './hooks';
import './styles.css';

export const CourseApplyForm = () => {
  const {
    formMethods,
    handleApplySubmit,
    isApplying,
    isSuccessModalOpen,
    closeSuccessModal,
  } = useCourseApplyForm();

  return (
    <div className="apply-page">
      <FormProvider {...formMethods}>
        <form onSubmit={handleApplySubmit}>
          <CourseSelectSection />
          <AgreementSection />
          <PaymentInfoSection />
          <PriceSummary />
          <div className="apply-submit-wrap">
            <Button type="submit" disabled={isApplying}>
              {isApplying ? '신청 중...' : '신청하기'}
            </Button>
          </div>
        </form>
      </FormProvider>
      <SuccessModal isOpen={isSuccessModalOpen} onClose={closeSuccessModal} />
    </div>
  );
};

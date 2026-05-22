import { useWatch } from 'react-hook-form';
import { COURSES } from '../constants';
import type { ApplyForm } from '../types';

export const PriceSummary = () => {
  const selectedCourseId = useWatch<ApplyForm, 'courseId'>({ name: 'courseId' }) ?? '';

  const selectedCourse = COURSES.find((course) => course.id === selectedCourseId);
  const totalPrice = selectedCourse?.price ?? 0;

  return (
    <div className="apply-price-summary">
      <span>총 결제 금액</span>
      <strong>{totalPrice.toLocaleString()}원</strong>
    </div>
  );
};

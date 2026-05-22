import { useEffect } from 'react';
import { useAtom } from 'jotai';
import { selectedCourseAtom, totalPriceAtom } from '@/stores/apply';
import { COURSES } from './CourseSelectSection';

export const PriceSummary = () => {
  const [selectedCourse] = useAtom(selectedCourseAtom);
  const [totalPrice, setTotalPrice] = useAtom(totalPriceAtom);

  useEffect(() => {
    const found = COURSES.find((c) => c.id === selectedCourse);
    setTotalPrice(found?.price ?? 0);
  }, [selectedCourse]);

  return (
    <div className="apply-price-summary">
      <span>총 결제 금액</span>
      <strong>{totalPrice.toLocaleString()}원</strong>
    </div>
  );
};

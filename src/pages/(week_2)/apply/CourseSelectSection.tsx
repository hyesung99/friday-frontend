import { useEffect } from 'react';
import { useAtom } from 'jotai';
import { Card } from '@/components/atoms/Card';
import { selectedCourseAtom } from '@/stores/apply';

export const COURSES = [
  { id: 'web-basic', title: '웹개발 입문반', price: 198000 },
  { id: 'algo-advanced', title: '알고리즘 심화반', price: 320000 },
  { id: 'react-master', title: 'React 마스터반', price: 450000 },
];

type Props = {
  register: any;
  errors: any;
  watch: any;
};

export const CourseSelectSection = ({ register, errors, watch }: Props) => {
  const [, setSelectedCourse] = useAtom(selectedCourseAtom);
  const courseId = watch('courseId');

  useEffect(() => {
    setSelectedCourse(courseId ?? null);
  }, [courseId]);

  return (
    <section className="apply-section">
      <h2>1. 강의 선택</h2>
      <Card>
        {COURSES.map((course) => (
          <label key={course.id} className="apply-radio-row">
            <input type="radio" value={course.id} {...register('courseId')} />
            <span>{course.title}</span>
            <span style={{ marginLeft: 'auto', color: '#666' }}>
              {course.price.toLocaleString()}원
            </span>
          </label>
        ))}
        {/* {errors.courseId && <p className="apply-error">{errors.courseId.message}</p>} */}
      </Card>
    </section>
  );
};

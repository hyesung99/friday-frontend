import type { ApplyForm, Course } from './types';

export const COURSES: Course[] = [
  { id: 'web-basic', title: '웹개발 입문반', price: 198000 },
  { id: 'algo-advanced', title: '알고리즘 심화반', price: 320000 },
  { id: 'react-master', title: 'React 마스터반', price: 450000 },
];

export const DEFAULT_APPLY_FORM_VALUES: ApplyForm = {
  courseId: '',
  name: '',
  phone: '',
  agreeService: false,
  agreePrivacy: false,
  agreeMarketing: false,
};

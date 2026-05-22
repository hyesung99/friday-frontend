import { atom } from 'jotai';

export const selectedCourseAtom = atom<string | null>(null);
export const totalPriceAtom = atom<number>(0);
export const isSuccessModalOpenAtom = atom<boolean>(false);

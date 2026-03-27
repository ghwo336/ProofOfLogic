import { atom } from 'jotai';
import type { User, Chapter, Solution } from '@/types';

export const userAtom = atom<User | null>(null);
export const selectedChapterAtom = atom<Chapter | '전체'>('전체');
export const solutionAtom = atom<Solution | null>(null);

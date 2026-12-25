import type { ReactNode } from 'react';

/** Reading options shared by the feature demos and the playground. */
export type TextSize = 'a' | 'a1' | 'a2' | 'a3';
export type LineHeight = 'small' | 'medium' | 'large';

export const TEXT_SCALE: Record<TextSize, number> = { a: 1, a1: 1.2, a2: 1.4, a3: 1.6 };
export const LINE_HEIGHT: Record<LineHeight, number> = { small: 1.5, medium: 1.8, large: 2.15 };
export const TEXT_WORD: Record<TextSize, string> = { a: 'default', a1: 'large', a2: 'extra large', a3: 'largest' };

const sizeLabel = (mark: string, word: string): ReactNode => (
  <>
    {mark}{' '}
    <span className="sr">{word} text</span>
  </>
);

export const TEXT_OPTIONS: { value: TextSize; label: ReactNode }[] = [
  { value: 'a', label: sizeLabel('A', 'Default') },
  { value: 'a1', label: sizeLabel('A+', 'Large') },
  { value: 'a2', label: sizeLabel('A++', 'Extra large') },
  { value: 'a3', label: sizeLabel('A+++', 'Largest') },
];

export const LINE_OPTIONS: { value: LineHeight; label: string }[] = [
  { value: 'small', label: 'Small' },
  { value: 'medium', label: 'Medium' },
  { value: 'large', label: 'Large' },
];

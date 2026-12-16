import React from 'react';

/**
 * A count you can see: one mark for each `per` items, with the first `marked`
 * of them drawn hollow. Decorative, because the number beside it says the same.
 */
export const Marks: React.FC<{ count: number; marked?: number; size?: number; gap?: number }> = ({
  count,
  marked = 0,
  size = 10,
  gap = 4,
}) => (
  <div aria-hidden className="flex flex-wrap content-start" style={{ gap }}>
    {Array.from({ length: count }, (_, i) => (
      <span
        key={i}
        className={`rounded-full ${i < marked ? 'border-2 border-person bg-transparent' : 'bg-machine'}`}
        style={{ width: size, height: size }}
      />
    ))}
  </div>
);

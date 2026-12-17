import React from 'react';
import home from '../../images/projects/hazri-home.webp';
import pin from '../../images/projects/hazri-pin.webp';
import face from '../../images/projects/hazri-face.webp';
import evidence from '../../images/projects/hazri-evidence.webp';

const screens = [
  { src: home, caption: 'Check in', alt: 'Student home screen with a Join Attendance button and an attendance total.' },
  { src: pin, caption: 'Enter the PIN', alt: 'Screen asking for the six-digit PIN the teacher is showing.' },
  {
    src: face,
    caption: 'Verify the face',
    alt: 'Face check with a man’s face in a circle and the instruction to blink.',
  },
  {
    src: evidence,
    caption: 'See the evidence',
    alt: 'Attendance record marked present. PIN and time are confirmed. Location is marked as not verified.',
  },
];

/** Three of the app screens, with the face check in the middle, for covers. Decorative. */
export const HazriCover: React.FC = () => (
  <div className="flex h-full w-full items-start justify-center gap-[4%] overflow-hidden bg-[#17379A] px-[7%] py-[3%]">
    {screens.filter((s) => s.src !== pin).map((s) => (
      <img key={s.src} src={s.src} alt="" loading="lazy" className="my-auto w-0 max-w-[15rem] flex-1 rounded-[7%/3.2%]" />
    ))}
  </div>
);

export const HazriPhones: React.FC = () => (
  <ul className="grid grid-cols-2 gap-x-4 gap-y-6 rounded bg-[#17379A] p-4 text-white sm:grid-cols-4 sm:gap-x-6 sm:p-7">
    {screens.map((s) => (
      <li key={s.src}>
        <img src={s.src} alt={s.alt} width={720} height={1565} loading="lazy" className="w-full rounded-[7%/3.2%]" />
        <p className="mt-3 text-center text-sm">{s.caption}</p>
      </li>
    ))}
  </ul>
);

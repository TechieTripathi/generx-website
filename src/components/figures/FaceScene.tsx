import React, { useId } from 'react';
import scene from '../../images/projects/face-scene.webp';
import { Seam } from '../Seam';

/** Detected faces, in the illustration's own pixel coordinates: x, y, width, height. */
const faces = [
  [149, 233, 74, 88],
  [273, 550, 101, 111],
  [447, 309, 69, 80],
  [651, 244, 53, 61],
  [687, 185, 44, 53],
  [763, 65, 43, 48],
  [620, 65, 43, 52],
  [809, 628, 88, 101],
  [1048, 622, 84, 99],
  [679, 118, 42, 50],
];

const Boxes: React.FC<{ stroke: string; width?: number }> = ({ stroke, width = 2.5 }) => (
  <>
    {faces.map(([x, y, w, h]) => (
      <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} fill="none" stroke={stroke} strokeWidth={width} vectorEffect="non-scaling-stroke" />
    ))}
  </>
);

/** The same scene as the detector keeps it: faces and nothing else. Fills its box. */
const FacesOnly: React.FC = () => {
  const clip = useId();
  return (
    <svg aria-hidden viewBox="0 0 1336 924" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full bg-night">
      <clipPath id={clip}>
        {faces.map(([x, y, w, h]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} />
        ))}
      </clipPath>
      <image href={scene} width={1336} height={924} clipPath={`url(#${clip})`} />
      <Boxes stroke="#7CC0EE" width={2} />
    </svg>
  );
};

interface FaceSceneProps {
  fill?: boolean;
  alt?: string;
  /** Shows the right half as the detector keeps it. Not draggable, so it can sit inside a link. */
  split?: boolean;
}

/** Illustration of a group entering a room, with a box around every detected face. */
export const FaceScene: React.FC<FaceSceneProps> = ({ fill, alt = '', split }) => (
  <div className={`relative bg-white ${fill ? 'h-full' : ''}`}>
    <img
      src={scene}
      alt={alt}
      width={1336}
      height={924}
      loading="lazy"
      className={`w-full ${fill ? 'h-full object-cover' : 'h-auto'}`}
    />
    {split ? (
      <div className="seam !absolute inset-0">
        <div className="seam-machine">
          <FacesOnly />
        </div>
        <div className="seam-line" />
      </div>
    ) : (
      <svg aria-hidden viewBox="0 0 1336 924" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <Boxes stroke="#125C98" />
      </svg>
    )}
  </div>
);

/** The draggable version: the room as a person sees it, and what the detector keeps. */
export const FaceSeam: React.FC<{ alt: string }> = ({ alt }) => (
  <Seam
    label="Compare the room with what the detector keeps"
    start={50}
    handleTop="87%"
    person={<img src={scene} alt={alt} width={1336} height={924} loading="lazy" className="block h-auto w-full bg-white" />}
    machine={<FacesOnly />}
  />
);

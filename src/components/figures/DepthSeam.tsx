import React from 'react';
import depth from '../../images/projects/package-depth-130.webp';
import photo from '../../images/projects/package-photo-130.webp';
import { Seam } from '../Seam';

/** One test photo, half as taken and half as the predicted depth. Not draggable, so it can sit inside a link. */
export const DepthSplit: React.FC = () => (
  <div className="seam h-full" style={{ '--seam': '33%' } as React.CSSProperties}>
    <img src={photo} alt="" loading="lazy" className="h-full w-full object-cover object-[50%_62%]" />
    <div className="seam-machine">
      <img src={depth} alt="" loading="lazy" className="h-full w-full object-cover object-[50%_62%]" />
    </div>
    <div className="seam-line" />
  </div>
);

/** The draggable version. */
export const DepthSeam: React.FC = () => (
  <Seam
    label="Compare the photo with its predicted depth map"
    start={33}
    handleTop="88%"
    className="max-w-md rounded"
    person={<img src={photo} width={562} height={750} loading="lazy" alt="A boxed product resting on office chairs." className="block h-auto w-full" />}
    machine={
      <img
        src={depth}
        width={562}
        height={750}
        loading="lazy"
        alt="The same scene as a depth map, with the front of the box in blue and two measured edges."
        className="h-full w-full object-cover"
      />
    }
  />
);

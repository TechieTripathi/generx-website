import React from 'react';
import belt from '../../images/projects/waste-belt.webp';
import labelled from '../../images/projects/waste-labelled.webp';
import { Seam } from '../Seam';

/** The same belt, plain on the left of the seam and labelled by the model on the right. */
export const WasteSeam: React.FC = () => (
  <Seam
    label="Compare the camera view with the labelled view"
    start={40}
    className="rounded"
    person={
      <img src={belt} width={1800} height={1012} loading="lazy" alt="Mixed waste on a straight conveyor belt, seen from directly above." className="block h-auto w-full" />
    }
    machine={
      <img
        src={labelled}
        width={1800}
        height={1012}
        loading="lazy"
        alt="The same belt with each object outlined, named and given a confidence score."
        className="h-full w-full object-cover"
      />
    }
  />
);

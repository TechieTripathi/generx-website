import React from 'react';
import { FaceScene } from './FaceScene';
import { DepthSplit } from './DepthSeam';
import { HazriCover } from './HazriPhones';
import { KnowledgeGraph } from './KnowledgeGraph';
import { RankDots } from './RankDots';
import density from '../../images/projects/garura-density.webp';
import reader from '../../images/projects/reader-desk.webp';
import methane from '../../images/projects/methane-map.webp';
import waste from '../../images/projects/waste-labelled.webp';
import firstAid from '../../images/projects/first-aid-box.webp';

const Photo: React.FC<{ src: string; className?: string }> = ({ src, className = '' }) => (
  <img src={src} alt="" loading="lazy" className={`h-full w-full object-cover ${className}`} />
);

const covers: Record<string, React.ReactNode> = {
  hazri: <HazriCover />,
  'face-recognition': <FaceScene fill split />,
  'garura-ai': <Photo src={density} className="object-left" />,
  'package-dimensions': <DepthSplit />,
  'hospital-ocr': <Photo src={reader} />,
  'methane-monitoring': <Photo src={methane} />,
  'waste-identification': <Photo src={waste} />,
  'first-aid-box': <Photo src={firstAid} />,
  'histo-ai': <KnowledgeGraph />,
  'story-similarity': <RankDots />,
};

/** Decorative: the project title next to it carries the meaning. */
export const ProjectCover: React.FC<{ id: string; className?: string }> = ({ id, className = '' }) => (
  <div className={`overflow-hidden rounded bg-white ${className}`}>{covers[id]}</div>
);

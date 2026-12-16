import React from 'react';
import enrol from '../../images/projects/face-enrol.webp';
import frames from '../../images/projects/face-frames.webp';
import frontal from '../../images/projects/face-frontal.webp';
import side from '../../images/projects/face-side.webp';
import { FaceScene } from './FaceScene';
import { Figure } from './Figure';

interface Node {
  title: string;
  detail: string;
  visual: React.ReactNode;
}

const Cover: React.FC<{ src: string; className?: string }> = ({ src, className = '' }) => (
  <img src={src} alt="" loading="lazy" className={`h-full w-full object-cover ${className}`} />
);

/** A face turned into a list of numbers, drawn as a grid of bars. */
const Embedding: React.FC = () => (
  <svg viewBox="0 0 160 120" className="h-full w-full bg-white" aria-hidden>
    {Array.from({ length: 24 }, (_, i) => {
      const h = 14 + ((i * 37) % 23) * 2.6;
      return <rect key={i} x={14 + i * 5.6} y={60 - h / 2} width={3.6} height={h} fill={i % 5 === 2 ? '#7CC0EE' : '#125C98'} />;
    })}
  </svg>
);

const Database: React.FC = () => (
  <svg viewBox="0 0 160 120" className="h-full w-full bg-white" aria-hidden fill="#EAF2F8" stroke="#125C98" strokeWidth={2.5}>
    {[78, 56, 34].map((y) => (
      <path key={y} d={`M44 ${y}v14c0 7 16 12 36 12s36-5 36-12v-14`} />
    ))}
    <ellipse cx={80} cy={34} rx={36} ry={12} fill="#fff" />
  </svg>
);

const Compare: React.FC = () => (
  <svg viewBox="0 0 160 120" className="h-full w-full bg-white" aria-hidden>
    <path d="M36 94 128 66M36 94 108 24" stroke="#125C98" strokeWidth={3} fill="none" />
    <path d="M128 66l-11-2 4 11zM108 24l-11 4 8 8z" fill="#125C98" />
    <path d="M78 81A44 44 0 0 0 67 63" stroke="#B96A00" strokeWidth={3} fill="none" />
  </svg>
);

const PoseFilter: React.FC = () => (
  <div className="grid h-full grid-cols-2 gap-px bg-line">
    {[
      [side, 'Dropped', '#C23B2E'],
      [frontal, 'Kept', '#125C98'],
    ].map(([src, label, colour]) => (
      <div key={label} className="relative min-h-0 overflow-hidden bg-white">
        <Cover src={src} className={label === 'Dropped' ? 'opacity-60 grayscale' : ''} />
        <span className="absolute inset-x-0 bottom-0 py-0.5 text-center text-[0.8125rem] font-semibold text-white" style={{ background: colour }}>
          {label}
        </span>
      </div>
    ))}
  </div>
);

const enrolment: Node[] = [
  { title: 'Record', detail: 'A 10-second video of each person, stored with their details under a unique ID.', visual: <Cover src={enrol} className="object-[50%_25%]" /> },
  { title: 'Sample', detail: 'One frame is taken for each second of video.', visual: <Cover src={frames} /> },
  { title: 'Detect', detail: 'RetinaFace, with a ResNet50 backbone, finds the face.', visual: <div className="h-full overflow-hidden"><img src={enrol} alt="" loading="lazy" className="h-full w-full scale-[1.9] object-cover object-[50%_10%]" /></div> },
  { title: 'Embed', detail: 'Facenet512 turns the face into 512 numbers.', visual: <Embedding /> },
  { title: 'Store', detail: 'The numbers go into a vector database.', visual: <Database /> },
];

const recognition: Node[] = [
  { title: 'Capture and track', detail: 'Faces are found in live or recorded video and followed from frame to frame.', visual: <FaceScene fill /> },
  { title: 'Filter by pose', detail: 'Side views and noisy faces are dropped. Frontal faces are kept.', visual: <PoseFilter /> },
  { title: 'Embed', detail: 'Facenet512 turns each kept face into 512 numbers.', visual: <Embedding /> },
  { title: 'Compare', detail: 'Cosine similarity against the database. Scores above the threshold are matches.', visual: <Compare /> },
  { title: 'Decide', detail: 'A rule engine reads the match log and writes the final result.', visual: (
    <div className="flex h-full flex-col justify-center gap-0.5 bg-white px-3 text-xs leading-tight">
      {['Track ID', 'Unique ID', 'Timestamp', 'Frame number'].map((c) => (
        <span key={c} className="border-b border-line pb-0.5 last:border-0">{c}</span>
      ))}
    </div>
  ) },
];

const Lane: React.FC<{ title: string; note: string; nodes: Node[] }> = ({ title, note, nodes }) => (
  <div>
    <h3 className="title-md">{title}</h3>
    <p className="text-[0.9375rem] text-slate">{note}</p>
    <ol className="mt-4 grid gap-x-6 gap-y-5 md:grid-cols-5">
      {nodes.map((n, i) => (
        <li key={n.title} className="relative grid grid-cols-[7.5rem_1fr] gap-4 md:block">
          <div className="aspect-[4/3] self-start overflow-hidden rounded border border-line">{n.visual}</div>
          {i < nodes.length - 1 && (
            <svg aria-hidden viewBox="0 0 10 16" className="absolute -right-[1.1rem] hidden h-4 w-2.5 md:top-[2.4rem] md:block" fill="none" stroke="#4A525B" strokeWidth={2}>
              <path d="m2 2 6 6-6 6" />
            </svg>
          )}
          <div>
            <h4 className="font-semibold md:mt-3">
              {i + 1}. {n.title}
            </h4>
            <p className="mt-0.5 text-[0.9375rem] leading-snug text-slate">{n.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  </div>
);

export const FaceArchitecture: React.FC = () => (
  <Figure
    n={2}
    caption="System architecture. People are enrolled once, then recognised in live or recorded video by comparing each face with the database. The people shown are drawings."
  >
    <div className="space-y-8 rounded bg-white p-4 sm:p-6">
      <Lane title="Enrolment" note="Done once for each person" nodes={enrolment} />
      <div className="border-t border-line pt-8">
        <Lane title="Recognition" note="Runs on every video, using the database built above" nodes={recognition} />
      </div>
    </div>
  </Figure>
);

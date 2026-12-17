import React from 'react';
import density from '../../images/projects/garura-density.webp';
import sightings from '../../images/projects/garura-sightings.webp';
import cameraMap from '../../images/projects/garura-cameras.webp';
import dispatch from '../../images/projects/garura-dispatch.webp';
import command from '../../images/projects/garura-command.webp';
import readerScreen from '../../images/projects/reader-screen.webp';
import readerDesk from '../../images/projects/reader-desk.webp';
import firstAid from '../../images/projects/first-aid-box.webp';
import firstAidFlow from '../../images/projects/first-aid-flow.webp';
import scrapTop1 from '../../images/projects/scrap-top-1.webp';
import scrapTop2 from '../../images/projects/scrap-top-2.webp';
import scrapLeft from '../../images/projects/scrap-left.webp';
import scrapInline from '../../images/projects/scrap-inline.webp';
import layers from '../../images/projects/garura-layers.webp';
import methane from '../../images/projects/methane-map.webp';
import { DepthSeam } from './DepthSeam';
import type { MethodStep } from '../../data/projects';
import { Workflow } from '../Workflow';
import { Figure } from './Figure';
import { HazriPhones } from './HazriPhones';
import { KnowledgeGraph } from './KnowledgeGraph';
import { ThresholdChart } from './ThresholdChart';

export const P: React.FC<{ children: React.ReactNode }> = ({ children }) => <p className="max-w-prose">{children}</p>;

/** A screenshot or picture that opens at full size when selected. */
export const Screen: React.FC<{ src: string; width: number; height: number; alt: string; className?: string }> = ({ src, width, height, alt, className = '' }) => (
  <a href={src} target="_blank" rel="noreferrer" aria-label={`${alt} Opens full size in a new tab.`} className={`block ${className}`}>
    <img src={src} width={width} height={height} loading="lazy" alt="" className="w-full rounded border border-line" />
  </a>
);

/* ── Package dimensions ─────────────────────────────────────────────── */

const TRUE_SIZE = { length: 71, height: 43 };
const measurements = [
  { view: 'From the front', runs: [[130, 89, 59], [160, 87, 52], [190, 88, 49]] },
  { view: 'From above', runs: [[130, 57, 41], [160, 65, 70], [190, 64, 40]] },
];
const signed = (n: number) => (n > 0 ? `+${n}` : `−${Math.abs(n)}`);

const PackageResults: React.FC = () => (
  <>
    <P>
      A single photo gave a plausible size but not a dependable one. From the front, every estimate was too large. From
      above, length was always too short and height swung between 3 cm under and 27 cm over.
    </P>
    <Figure
      n={2}
      caption={
        <>
          True size of the box (shaded, 71 × 43 cm) and estimated size (blue outline), drawn to scale. The label under
          each drawing is the estimate.
        </>
      }
    >
      <div className="space-y-6 rounded bg-white p-4 sm:p-6">
        {measurements.map(({ view, runs }) => (
          <div key={view}>
            <p className="font-medium">{view}</p>
            <div className="mt-2 grid grid-cols-3 gap-3 sm:gap-8">
              {runs.map(([distance, length, height]) => (
                <div key={distance}>
                  <svg viewBox="-1 -1 94 74" className="w-full" aria-hidden>
                    <rect x={0} y={72 - TRUE_SIZE.height} width={TRUE_SIZE.length} height={TRUE_SIZE.height} fill="#B9C9D4" />
                    <rect x={0} y={72 - height} width={length} height={height} fill="none" stroke="#125C98" strokeWidth={2} vectorEffect="non-scaling-stroke" />
                  </svg>
                  <p className="mt-2 text-sm leading-snug sm:text-[0.9375rem]">
                    <span className="font-medium">
                      {length} × {height} cm
                    </span>
                    <span className="block text-slate">at {distance} cm</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Figure>
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Difference from the true size, in centimetres">
      <table className="data-table max-w-prose">
        <caption className="mb-2 text-left font-medium">Difference from the true size, in centimetres</caption>
        <thead>
          <tr>
            <th scope="col">View</th>
            <th scope="col">Distance</th>
            <th scope="col">Length</th>
            <th scope="col">Height</th>
          </tr>
        </thead>
        <tbody>
          {measurements.flatMap(({ view, runs }) =>
            runs.map(([d, l, h]) => (
              <tr key={view + d}>
                <th scope="row">{view}</th>
                <td>{d} cm</td>
                <td>{signed(l - TRUE_SIZE.length)}</td>
                <td>{signed(h - TRUE_SIZE.height)}</td>
              </tr>
            )),
          )}
        </tbody>
      </table>
    </div>
    <Figure
      n={3}
      caption="One of the test photos and the depth map predicted from it. Drag the seam to compare them. Blue is near and red is far. The white lines mark the measured edges: 0.57 m and 0.41 m."
    >
      <DepthSeam />
    </Figure>
  </>
);

/* ── Face recognition ───────────────────────────────────────────────── */

const funnel: [string, number][] = [
  ['Faces detected', 23834],
  ['Facing the camera', 14267],
  ['Matched to a person', 4976],
];

const FaceResults: React.FC = () => (
  <>
    <P>
      All 24 people in the video were named. That is encouraging, but the test was easier than real use, because
      everyone who appeared was already enrolled.
    </P>
    <Figure n={3} caption="Faces remaining at each stage, counted across all 2,731 frames. One person appears in many frames.">
      <ul className="space-y-4 rounded bg-white p-4 sm:p-6">
        {funnel.map(([label, value]) => (
          <li key={label}>
            <div className="flex justify-between gap-4">
              <span>{label}</span>
              <span className="font-semibold">{value.toLocaleString('en-IN')}</span>
            </div>
            <div className="mt-1.5 h-3 rounded-r bg-machine" style={{ width: `${(value / funnel[0][1]) * 100}%` }} aria-hidden />
          </li>
        ))}
      </ul>
    </Figure>
    <h3 className="title-md mt-12">Where it goes wrong</h3>
    <div className="mt-3 space-y-4">
      <P>
        Each tracked face belongs to one person, so it should only ever receive one name. Of the 95 tracks with a match,
        30 received two or more. Those extra names account for 155 of 4,976 matches, or about 3%. This is the least
        there could be, because a face that only ever received one wrong name isn’t counted.
      </P>
      <P>
        The main cause is the match threshold of 0.65, which is low enough for two different people to pass. Raising it
        to 0.72 would have removed 83% of the wrong matches and still named all 24 people.
      </P>
    </div>
    <Figure
      n={4}
      caption="What would have happened at a stricter threshold, recalculated from the saved match scores. Move the slider to compare. A wrong match is one that disagrees with the name most often given to the same tracked face."
    >
      <ThresholdChart />
    </Figure>
  </>
);

/* ── GARURA AI ──────────────────────────────────────────────────────── */

const cameras = [
  ['CAM-01', 'Crowd on the route', 'Found', '0.66'],
  ['CAM-02', 'Procession road', 'No match', ''],
  ['CAM-03', 'Flyover', 'No match', ''],
  ['CAM-04', 'Fenced path, high camera', 'Found (source of the photo)', '0.71'],
  ['CAM-05', 'Fenced path, ground level', 'No match', ''],
  ['CAM-06', 'Brahma Kund steps', 'No match', ''],
];

const levels = [
  ['#2E7D4F', 'Normal', 'Occupancy and flow are normal.', 'Monitor as usual.'],
  ['#E3B505', 'Caution', 'Density, queues or unstable flow are increasing.', 'Prepare staff and watch closely.'],
  ['#E07A1F', 'High risk', 'Serious congestion or unusual movement.', 'Start the incident response once verified.'],
  ['#B3261E', 'Critical', 'A critical safety condition is confirmed.', 'Authorised teams respond together at once.'],
];

const GaruraResults: React.FC = () => (
  <>
    <P>
      We have run two demonstrations on recorded footage from the 2021 Haridwar Kumbh. The first estimated people per
      square metre, by zone, on the Har Ki Pauri bridge. The second searched six cameras for one person.
    </P>
    <h3 className="title-md mt-10">Measuring the crowd</h3>
    <Figure
      n={2}
      caption="The crowd monitor running on public broadcast footage from 2021. It outlines the bridge as a zone, reports a peak of 1.1 people per square metre and scores the risk at 14 out of 100."
    >
      <Screen src={density} width={960} height={540} alt="Crowd monitor screen with a zone outlined on the bridge, a green normal level and live readings." />
    </Figure>
    <h3 className="title-md mt-12">Finding one person in a crowd</h3>
    <div className="mt-3">
      <P>
        The system compared one photo with 49,282 face detections. It found the person on the camera the photo came from,
        as expected, and on one other camera in a dense crowd. It also flagged two look-alikes for review, and the
        operator rejected both. That is why a person confirms every match.
      </P>
    </div>
    <div className="mt-6 overflow-x-auto" tabIndex={0} role="region" aria-label="Search results by camera">
      <table className="data-table">
        <caption className="mb-2 text-left font-medium">Search results by camera</caption>
        <thead>
          <tr>
            <th scope="col">Camera</th>
            <th scope="col">View</th>
            <th scope="col">Result</th>
            <th scope="col">Match score</th>
          </tr>
        </thead>
        <tbody>
          {cameras.map(([id, view, result, score]) => (
            <tr key={id}>
              <th scope="row" className="whitespace-nowrap [font-variant-numeric:normal]">{id}</th>
              <td>{view}</td>
              <td className={score ? 'font-semibold' : 'text-slate'}>{result}</td>
              <td>{score || <span className="text-slate">None</span>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <Figure
      n={3}
      caption="The same search on the map, with a suggested action for volunteers. Matches and times are from the demonstration. Camera positions and the route are indicative. © OpenStreetMap contributors."
    >
      <Screen src={sightings} width={1800} height={773} alt="Map of six cameras with two marked as sightings, beside a list of match results and a suggested action." />
    </Figure>
    <h3 className="title-md mt-12">The control room screens</h3>
    <div className="mt-3">
      <P>These screens show how the full system is designed to work. Their values are samples, not live data.</P>
    </div>
    <Figure
      n={4}
      caption="Command centre. One screen brings together occupancy, alerts, lost-person cases and response units. Sample values. © OpenStreetMap contributors."
    >
      <Screen src={command} width={1800} height={665} alt="Command centre screen with a map of Haridwar and six summary tiles." />
    </Figure>
    <Figure
      n={5}
      caption="Cameras and zones. Each camera is surveyed once and each zone has a safe capacity. The table ranks zones by people per square metre. Sample values. © OpenStreetMap contributors."
    >
      <Screen src={cameraMap} width={1800} height={773} alt="Map of Har Ki Pauri with camera view cones and five numbered zones, beside a table of density and capacity." />
    </Figure>
    <Figure
      n={6}
      caption="Dispatch. When an alert is verified, the map shows the nearest teams by real road and footpath routes. Units and times are illustrative. © OpenStreetMap contributors."
    >
      <Screen src={dispatch} width={1800} height={773} alt="Map with a high-risk alert and nearby ambulance, police and volunteer units, with travel times." />
    </Figure>
    <Figure
      n={7}
      caption="The command map is built in four layers. From the bottom: base map, zones with safe capacities, crowd density and forecast, then cameras and response teams. © OpenStreetMap contributors."
    >
      <img src={layers} width={1200} height={987} loading="lazy" alt="Four map layers stacked above one another." className="mx-auto w-full max-w-xl" />
    </Figure>
    <h3 className="title-md mt-12">Alert levels</h3>
    <ul className="mt-4 border-t border-line">
      {levels.map(([colour, name, condition, response]) => (
        <li key={name} className="grid gap-x-6 gap-y-1 border-b border-line py-3.5 sm:grid-cols-[8rem_1fr_1fr]">
          <span className="flex items-center gap-2.5 font-semibold">
            <span className="h-3.5 w-3.5 shrink-0 rounded-full" style={{ background: colour }} aria-hidden />
            {name}
          </span>
          <span>{condition}</span>
          <span className="text-slate">{response}</span>
        </li>
      ))}
    </ul>
  </>
);

/* ── Methane ────────────────────────────────────────────────────────── */

const MethaneResults: React.FC = () => (
  <>
    <P>
      The tool produces a map and summary values for any area. The example below covers a region about 100 km across in
      the plains of north Bihar, for the week of 26 December 2023 to 1 January 2024.
    </P>
    <Figure
      n={2}
      caption="Average methane across the region. Green is about 1,900 ppb, yellow about 1,925 ppb and red above 1,950 ppb. Base map © OpenStreetMap contributors."
    >
      <img src={methane} width={822} height={536} loading="lazy" alt="Circular map overlay in green, yellow and orange, with the highest methane readings towards the south-west edge." className="w-full rounded" />
    </Figure>
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Values reported by the tool">
      <table className="data-table max-w-prose">
        <caption className="mb-2 text-left font-medium">Values reported by the tool</caption>
        <thead>
          <tr>
            <th scope="col">Analysis</th>
            <th scope="col">Lowest</th>
            <th scope="col">Average</th>
            <th scope="col">Highest</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">The week shown above</th>
            <td>1,897&nbsp;ppb</td>
            <td>1,925&nbsp;ppb</td>
            <td>1,945&nbsp;ppb</td>
          </tr>
          <tr>
            <th scope="row">Monthly averages, 2023 (a separate saved analysis)</th>
            <td>1,906&nbsp;ppb in June</td>
            <td>1,935&nbsp;ppb</td>
            <td>1,984&nbsp;ppb in August</td>
          </tr>
        </tbody>
      </table>
    </div>
  </>
);

/* ── Projects without measured results yet ──────────────────────────── */

const OcrResults: React.FC = () => (
  <>
    <P>
      The prototype converts handwritten ward notes and printed laboratory tables, and shows the result beside the
      original. We have not measured its error rate yet, so we don’t quote an accuracy figure.
    </P>
    <Figure n={2} caption="Illustration of the side-by-side view. The handwritten page is on the left and the structured version on the right, with one line marked for checking. The record is made up.">
      <Screen src={readerScreen} width={1600} height={1168} alt="Reader screen with a handwritten ward note beside the same note as headings, lists and a table of lab results." />
    </Figure>
    <Figure n={3} caption="From paper to tablet: a ward note becomes text that staff can read, check and correct. Concept image with a made-up record.">
      <Screen src={readerDesk} width={1200} height={900} alt="A clipboard with a handwritten ward note next to a tablet showing the structured version." />
    </Figure>
  </>
);

const phoneSteps: MethodStep[] = [
  { title: 'Take a photo', detail: 'The user photographs the wound with a phone.', by: 'person' },
  { title: 'Send', detail: 'The mobile app sends the image to the AI model.', by: 'machine' },
  { title: 'Classify', detail: 'The model finds the type of wound and measures its size.', by: 'machine' },
  { title: 'Dispense', detail: 'A microcontroller turns the motors that release the ointment and bandage.', by: 'machine' },
  { title: 'Treat', detail: 'The user follows the steps on the screen.', by: 'person' },
];

const FirstAidResults: React.FC = () => (
  <>
    <P>
      The prototype runs the full sequence from photo to dispensed supplies. We have not yet measured how often it
      identifies a wound correctly, so we don’t quote an accuracy figure.
    </P>
    <Figure n={2} caption="Concept render of the box: the six-bay carousel, the screen with dressing steps, the close-up camera with its ring light, and the tray where supplies drop. Not a photo of the prototype.">
      <Screen src={firstAid} width={1200} height={900} className="max-w-3xl" alt="White wall-mounted first aid box with a round supply carousel, a screen, a camera and a delivery tray." />
    </Figure>
    <h3 className="title-md mt-12">From a phone photo to the right dressing</h3>
    <div className="mt-3">
      <P>
        The photo can also come from our mobile app. The design uses the type of wound to choose the ointment and its
        size to choose the bandage. We have no test results to report for the size measurement yet.
      </P>
    </div>
    <Figure n={3} caption="A phone photo gives the type and size of the wound, and the box releases the matching ointment and bandage. Concept illustration with sample values. For minor wounds only.">
      <Screen src={firstAidFlow} width={2000} height={635} alt="A phone showing an outlined wound labelled abrasion, 32 by 14 mm, then the first aid box, then antiseptic ointment and a medium bandage." />
    </Figure>
    <Figure n={4} caption="The same sequence step by step, from the person who is hurt back to their treatment.">
      <Workflow steps={phoneSteps} />
    </Figure>
  </>
);

/* ── Hazri ──────────────────────────────────────────────────────────── */

const checks = [
  ['Session PIN', 'The student has the code shown in class', 'It can be shared, so it expires within minutes'],
  ['Location', 'The phone is near the classroom', 'It is often weak indoors, and can be faked'],
  ['Bluetooth', 'The phone is within range of the room’s beacon or the teacher’s phone', 'It shows the phone is there, not who holds it'],
  ['Live face', 'The right person is holding the phone', 'It doesn’t show where they are'],
];

const HazriResults: React.FC = () => (
  <>
    <P>
      Hazri is released and works from check-in to record. We have not published field error rates, so we don’t quote an
      accuracy figure.
    </P>
    <Figure n={2} caption="Four screens from the student app. In the last one, the phone had no usable GPS signal, so location is shown as not verified. Names and the class are hidden.">
      <HazriPhones />
    </Figure>
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="What each check shows">
      <table className="data-table">
        <caption className="mb-2 text-left font-medium">What each check shows, and why one is not enough</caption>
        <thead>
          <tr>
            <th scope="col">Check</th>
            <th scope="col">What it shows</th>
            <th scope="col">Its weakness alone</th>
          </tr>
        </thead>
        <tbody>
          {checks.map(([name, shows, weakness]) => (
            <tr key={name}>
              <th scope="row" className="whitespace-nowrap">{name}</th>
              <td>{shows}</td>
              <td className="text-slate">{weakness}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <p className="mt-8 max-w-prose">
      Hazri runs on phones people already carry. For a fixed camera at an entrance, see{' '}
      <a href="#/projects/face-recognition" className="link">
        Mass face recognition
      </a>
      .
    </p>
  </>
);

/* ── Language AI ────────────────────────────────────────────────────── */

const HistoResults: React.FC = () => (
  <>
    <P>
      We have no measured results to report yet. The example below shows the idea: once facts are linked, a question
      about one event can lead to the people and places connected to it.
    </P>
    <Figure n={2} caption="A small knowledge graph around one event. The large white circle is the event, rings are places and grey circles are people. Illustration, not a screenshot.">
      <div className="overflow-hidden rounded">
        <KnowledgeGraph alt="Uprising of 1857 linked to Jhansi, Kanpur, Delhi and Lucknow, and to Rani Lakshmibai, Nana Sahib and Bahadur Shah Zafar." />
      </div>
    </Figure>
  </>
);

const scores: [string, string, number, string][] = [
  ['Guessing', '50%', 50, 'bg-slate/50'],
  ['Comparing meaning only', '71%', 71, 'bg-machine/60'],
  ['Our full system', '75%', 75, 'bg-machine'],
  ['People', 'about 78%', 78, 'bg-person'],
];

const StoryResults: React.FC = () => (
  <>
    <P>
      SemEval is a series of shared challenges where research teams test their systems on the same hidden data. Our system
      ranked third of 47 in the narrative similarity task, about three points below the score people reach.
    </P>
    <Figure n={2} caption="Share of correct answers. Each question has two options, so guessing would give 50%.">
      <ul className="space-y-4 rounded bg-white p-4 sm:p-6">
        {scores.map(([label, value, width, colour]) => (
          <li key={label}>
            <div className="flex justify-between gap-4">
              <span>{label}</span>
              <span className="font-semibold">{value}</span>
            </div>
            <div className="mt-1.5 h-3 bg-silver" aria-hidden>
              <div className={`h-3 rounded-r ${colour}`} style={{ width: `${width}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </Figure>
    <P>
      The questions were chosen to be hard. Each one was kept only if two commercial language models disagreed on the
      answer.
    </P>
  </>
);

/* ── Steel scrap ────────────────────────────────────────────────────── */

// The same colours as the boxes in the pictures.
const groups = [
  ['#7CC0EE', 'Ferrous scrap'],
  ['#F0B45E', 'Non-ferrous metal'],
  ['#FF8FA3', 'Non-metal waste'],
];

const views = [
  {
    src: scrapTop1,
    title: 'Top camera: mixed scrap',
    counts: [12, 2, 5],
    text: 'The overhead camera sees the full width of the belt. The model identified 19 objects in this frame. Each one is marked with its name and a confidence score.',
    alt: 'Belt seen from above, with boxes around plates, pipes, gears, rebar, a can, a copper bar, bottles, tyres and wood.',
  },
  {
    src: scrapTop2,
    title: 'Top camera: separating metals from waste',
    counts: [10, 5, 5],
    text: 'A second batch of 20 objects, with copper and aluminium mixed in with the steel. The model separates them from the steel, and from plastic, rubber and wood.',
    alt: 'A second batch from above, with three copper bars and two aluminium cans among steel parts, bottles, a tyre and wood.',
  },
  {
    src: scrapLeft,
    title: 'Left camera: side view',
    counts: [11, 2, 5],
    text: 'An angled view shows height and shape, which are harder to judge from above. The model identified 18 objects here, including several that partly hide one another.',
    alt: 'Belt seen from the side at an angle, with boxes around overlapping steel parts, a copper coil, a can, bottles, tyres and wood.',
  },
  {
    src: scrapInline,
    title: 'Inline camera: view along the belt',
    counts: [9, 1, 5],
    text: 'This is the same batch as the left camera from another direction, with 15 objects identified. Three items the left camera sees are outside this view, which is why more than one camera helps.',
    alt: 'Belt seen along its length, with boxes around steel parts, a can, bottles, tyres and wood.',
  },
];

const ScrapResults: React.FC = () => (
  <>
    <P>
      We ran the model on simulated scenes from three camera positions. The boxes, names and scores below are its own
      output. We have not measured its accuracy on real scrap yet.
    </P>
    {views.map((v, i) => (
      <div key={v.src} className="mt-12">
        <h3 className="title-md">{v.title}</h3>
        <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-[0.9375rem]">
          {groups.map(([colour, name], g) => (
            <li key={name} className="flex items-center gap-2">
              <span aria-hidden className="size-3" style={{ background: colour }} />
              {name} <span className="font-semibold">{v.counts[g]}</span>
            </li>
          ))}
        </ul>
        <Figure n={i + 2} caption={v.text}>
          <Screen src={v.src} width={1800} height={1012} alt={v.alt} />
        </Figure>
      </div>
    ))}
  </>
);

export const projectResults: Record<string, React.FC> = {
  'scrap-detection': ScrapResults,
  hazri: HazriResults,
  'histo-ai': HistoResults,
  'story-similarity': StoryResults,
  'package-dimensions': PackageResults,
  'face-recognition': FaceResults,
  'garura-ai': GaruraResults,
  'methane-monitoring': MethaneResults,
  'hospital-ocr': OcrResults,
  'first-aid-box': FirstAidResults,
};

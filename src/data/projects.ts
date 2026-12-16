/**
 * All project content lives here. To add a project, add an entry to `projects`
 * and, if it has results to show, a component in `components/figures/results.tsx`.
 *
 * House rule: every number must be traceable to a run, a measurement or a source
 * document. If there is no measured result yet, say so in `finding`.
 */

export type AreaId = 'healthcare' | 'biosensing' | 'computer-vision' | 'smart-environments';
export type Stage = 'Design' | 'Experiment' | 'Prototype';
export type Actor = 'machine' | 'person';

export interface MethodStep {
  title: string;
  detail: string;
  by: Actor;
}

export interface Publication {
  title: string;
  venue: string;
  year: number;
  url?: string;
}

export interface Project {
  id: string;
  /** Leaves the project off every page. Its text still ships to visitors, and this repo is public, so never add a confidential one here. */
  hidden?: boolean;
  title: string;
  /** One sentence: what it does. */
  summary: string;
  /** A project can belong to more than one research area. The first is its main one. */
  areas: AreaId[];
  stage: Stage;
  stageNote: string;
  /** The one-line result shown in lists. */
  finding: string;
  facts: { label: string; value: string }[];
  problem: string;
  approach: string;
  objectives: string[];
  methodIntro: string;
  method: MethodStep[];
  contributions: string[];
  limits: string[];
  next: string[];
  data: string[];
  publications: Publication[];
  imageCredit?: string;
}

const allStages: { name: Stage; meaning: string }[] = [
  { name: 'Design', meaning: 'Defined and checked on paper or in the lab. The device is still being built.' },
  { name: 'Experiment', meaning: 'Tested at small scale to learn whether the method works.' },
  { name: 'Prototype', meaning: 'Works end to end. Not yet validated for everyday use.' },
];

/** In order, from idea to working system. */
export const stageNames = allStages.map((s) => s.name);

const allAreas: { id: AreaId; name: string; description: string }[] = [
  {
    id: 'computer-vision',
    name: 'Computer vision',
    description: 'Vision models and camera systems that detect, measure and understand what they see.',
  },
  {
    id: 'smart-environments',
    name: 'Smart environments',
    description: 'Sensor networks and automation that make spaces aware and responsive.',
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    description: 'Connected devices and software for monitoring, diagnostics support and care workflows.',
  },
  {
    id: 'biosensing',
    name: 'Biosensing',
    description: 'Sensor hardware and signal processing that turn biological signals into reliable data.',
  },
];

const allProjects: Project[] = [
  {
    id: 'face-recognition',
    title: 'Mass face recognition',
    summary: 'Records attendance by recognising enrolled people as they walk past a 4K camera.',
    areas: ['computer-vision'],
    stage: 'Prototype',
    stageNote: 'Tested on one recorded video of 24 enrolled people',
    finding: 'Named all 24 enrolled people. 30 of 95 tracked faces also drew a second, wrong name.',
    facts: [
      { label: 'Input', value: '4K video at 60 frames per second' },
      { label: 'Output', value: 'One attendance event per confirmed person' },
      { label: 'Models', value: 'RetinaFace detection, Facenet512 matching, SORT tracking' },
      { label: 'Camera position', value: '6 to 9 m from the entry point' },
    ],
    problem:
      'Taking attendance for a large group is slow. Matching faces automatically is faster, but a single blurred frame can produce the wrong name.',
    approach:
      'We treat each frame as evidence, not as an answer. The system follows a face across the video, collects a vote from each usable frame and only confirms a name when the votes agree.',
    objectives: [
      'Recognise people as they walk, without asking them to stop.',
      'Reduce wrong names by voting across many frames.',
      'Answer “unknown” when the evidence is weak.',
    ],
    methodIntro: 'A name is confirmed for a whole track, never from a single frame.',
    method: [
      { title: 'Detect', detail: 'Find every face in the frame.', by: 'machine' },
      { title: 'Track', detail: 'Follow each face from frame to frame.', by: 'machine' },
      { title: 'Filter', detail: 'Drop faces that are turned away from the camera.', by: 'machine' },
      { title: 'Match', detail: 'Compare the face with the enrolled people.', by: 'machine' },
      { title: 'Vote', detail: 'Confirm a name once enough frames agree, or mark it unknown.', by: 'machine' },
    ],
    contributions: [
      'Track-level voting that replaces single-frame decisions.',
      'An error analysis that counts wrong matches without hand labelling, by looking for faces that received two names.',
    ],
    limits: [
      'Everyone in the video was enrolled, so we have not tested how it handles a stranger.',
      'The footage comes from one camera, one place and one day.',
      'Frames have not been labelled by hand, so we can’t give a true accuracy figure.',
      'It does not run in real time yet.',
    ],
    next: [
      'Raise the match threshold and answer “unknown” when the top two names are close.',
      'Label every track by hand to measure accuracy properly.',
      'Test with people who are not enrolled.',
    ],
    data: [
      'The footage and enrolment photos show identifiable people, so we don’t share them. This page uses totals and drawings only.',
      'Test set: one 45-second video of 2,731 frames, and 241 enrolment images of 24 people.',
    ],
    publications: [],
    imageCredit: 'Illustration. No real person is shown.',
  },
  {
    id: 'garura-ai',
    title: 'GARURA AI',
    summary:
      'A crowd safety system for the Haridwar Kumbh 2027 that watches for dangerous crowding and helps find lost pilgrims.',
    areas: ['smart-environments', 'computer-vision'],
    stage: 'Prototype',
    stageNote: 'Two demonstrations on recorded footage. The full system is a proposal.',
    finding: 'In recorded footage, one photo located a pilgrim on 2 of 6 cameras.',
    facts: [
      { label: 'Setting', value: 'Haridwar Kumbh, 14 January to 20 April 2027' },
      { label: 'Input', value: 'CCTV, drones, GPS trackers, gate counters and weather' },
      { label: 'Output', value: 'Zone alerts, forecasts and a live map for the control room' },
      { label: 'Full name', value: 'Governance, Analytics, Risk Understanding, Response & Action' },
    ],
    problem:
      'Very large crowds can become dangerous within minutes. Control rooms see many camera views, but often not where pressure is building or who is closest to help.',
    approach:
      'GARURA AI turns camera views into people per square metre on a map, warns when a zone nears its safe capacity and suggests the nearest team. A person verifies every alert before anyone is sent.',
    objectives: [
      'Measure crowd density zone by zone.',
      'Warn of surges, counter-flow and compression as they form.',
      'Forecast crowding up to an hour ahead.',
      'Help families find lost relatives, with their consent.',
    ],
    methodIntro: 'The system detects and suggests. People decide.',
    method: [
      { title: 'Collect', detail: 'Bring together video, GPS, sensors, weather and the bathing-day calendar.', by: 'machine' },
      { title: 'Measure', detail: 'Estimate density, flow and queues in each mapped zone.', by: 'machine' },
      { title: 'Forecast', detail: 'Estimate how risk will change over the next hour.', by: 'machine' },
      { title: 'Verify', detail: 'An operator checks the evidence and confirms or rejects the alert.', by: 'person' },
      { title: 'Respond', detail: 'The nearest authorised team acts, and the outcome is reviewed.', by: 'person' },
    ],
    contributions: [
      'A map that places every camera, zone, alert and response team by GPS.',
      'Khoya-Paya, a lost-and-found search that works only inside an open case, with the family’s consent.',
      'An alert format that always carries its evidence, location, confidence and owner.',
    ],
    limits: [
      'Video alone can’t tell whether a crowd is panicking or angry. The system flags unusual movement and people judge what it means.',
      'Forecast windows are proposed. We have not measured their accuracy.',
      'The face search demonstration uses a model licensed for research only. Deployment needs a different licence or model.',
    ],
    next: [
      'Connect to the event’s own command centre and cameras.',
      'Survey the position and view of each camera.',
      'Tune alert levels on the early bathing days before the peak.',
      'Add a large language model (LLM) that writes short incident summaries in Hindi and English, so operators can brief teams faster.',
    ],
    data: [
      'The demonstrations use public broadcast footage of the 2021 Haridwar Kumbh.',
      'Crowd counts are anonymous. There are no watch-lists, and a lost person’s photo and matches are deleted when the case closes.',
    ],
    publications: [],
    imageCredit: 'Demonstration on public broadcast footage of the 2021 Haridwar Kumbh.',
  },
  {
    id: 'package-dimensions',
    title: 'Package dimensions from one photo',
    summary: 'Estimates the length and height of a box from a single phone photo, without a ruler or marker.',
    areas: ['computer-vision'],
    stage: 'Experiment',
    stageNote: 'One box, two viewpoints, three distances',
    finding: 'Errors of 2 to 27 cm on a 71 × 43 cm box. Not accurate enough to use yet.',
    facts: [
      { label: 'Input', value: 'One 12 MP photo from a Redmi Note 6 Pro' },
      { label: 'Output', value: 'Length and height in centimetres' },
      { label: 'Model', value: 'ML-Depth-Pro, about 7 GB of GPU memory' },
      { label: 'Tested at', value: '130, 160 and 190 cm from the camera' },
    ],
    problem:
      'Couriers and warehouses need package sizes, but measuring by hand is slow and dedicated scanners are expensive.',
    approach:
      'We tested whether a depth model can recover real size from one ordinary photo. It estimates how far away each pixel is, and we measure between the corners of the box.',
    objectives: [
      'Find out whether one photo is enough to measure a box.',
      'Compare a front view with a view from above.',
      'See how the error changes with distance.',
    ],
    methodIntro: 'We photographed one 71 × 43 cm box from two viewpoints at three distances: six measurements in all.',
    method: [
      { title: 'Photograph', detail: 'One colour photo, with no marker or reference object in view.', by: 'person' },
      { title: 'Estimate depth', detail: 'ML-Depth-Pro predicts the distance to every pixel.', by: 'machine' },
      { title: 'Mark corners', detail: 'The corners of the box are selected on the depth map.', by: 'person' },
      { title: 'Measure', detail: 'The distance between corners gives length and height.', by: 'machine' },
    ],
    contributions: [
      'A direct comparison of predicted and true size across viewpoint and distance.',
      'A clear account of where single-photo depth breaks down.',
    ],
    limits: [
      'We tested one box, so these results don’t describe other shapes or sizes.',
      'Edges are unreliable where the box and the floor are at a similar depth.',
      'The result changes with the points that are selected.',
    ],
    next: [
      'Calibrate the scene with an object of known size.',
      'Combine several photos from different viewpoints.',
      'Refine the depth map along the edges of the box.',
    ],
    data: ['The test set is six photos of one box. It contains no people. Contact us if you would like to see it.'],
    publications: [],
  },
  {
    id: 'hospital-ocr',
    title: 'Hospital document reader',
    summary: 'Turns handwritten and scanned hospital records into structured text that staff can check against the original.',
    areas: ['healthcare', 'computer-vision'],
    stage: 'Prototype',
    stageNote: 'Working viewer with original and converted pages side by side',
    finding: 'Converts handwritten notes and lab tables. No accuracy figure to report yet.',
    facts: [
      { label: 'Input', value: 'Handwritten and printed hospital documents, as scans or PDFs' },
      { label: 'Output', value: 'Structured HTML and Markdown' },
      { label: 'Keeps', value: 'Tables, page order and document structure' },
      { label: 'Checking', value: 'Original and converted page shown side by side' },
    ],
    problem:
      'Hospital records are often handwritten or scanned. They are slow to search, hard to share between systems and can’t be used by software.',
    approach:
      'The reader converts each page into structured text and shows it beside the original, so a member of staff can spot and correct mistakes.',
    objectives: [
      'Read both handwriting and print from hospital documents.',
      'Preserve tables, such as lab results, instead of flattening them.',
      'Make every converted page easy to verify against its source.',
    ],
    methodIntro: 'Each page is converted separately, then checked by a person before it is relied on.',
    method: [
      { title: 'Load', detail: 'Choose a case and document, then move through it page by page.', by: 'person' },
      { title: 'Read', detail: 'The model recognises handwriting, printed text and tables.', by: 'machine' },
      { title: 'Structure', detail: 'The text is rebuilt as HTML and Markdown with its tables intact.', by: 'machine' },
      { title: 'Verify', detail: 'Staff compare the result with the original page, side by side.', by: 'person' },
    ],
    contributions: [
      'A single reader for handwritten notes and printed lab tables.',
      'A side-by-side view that makes checking part of the workflow.',
    ],
    limits: [
      'We have not published a measured error rate for handwriting or tables.',
      'Converted text should always be checked against the original before clinical use.',
    ],
    next: ['Measure character and table accuracy on a labelled set of pages.', 'Record corrections so errors can be tracked over time.'],
    data: ['Medical records are confidential. The images on this page show a made-up sample record, not a patient’s document.'],
    publications: [],
    imageCredit: 'Concept image with a made-up sample record.',
  },
  {
    id: 'methane-monitoring',
    title: 'Satellite methane monitoring',
    summary: 'Maps methane over any chosen region using free satellite data.',
    areas: ['computer-vision'],
    stage: 'Prototype',
    stageNote: 'Working map tool with saved analyses and reports',
    finding: 'Maps methane and monthly averages for a chosen area. Not yet checked against ground sensors.',
    facts: [
      { label: 'Input', value: 'Open satellite data, such as Sentinel-5P (TROPOMI)' },
      { label: 'Output', value: 'Concentration maps, monthly averages and reports' },
      { label: 'Unit', value: 'Parts per billion (ppb), averaged through the air column' },
      { label: 'Region', value: 'Any area drawn on the map, or a 50 km radius' },
    ],
    problem:
      'Methane is a powerful greenhouse gas, but ground sensors are sparse and commercial monitoring is costly.',
    approach:
      'The tool takes openly available satellite readings, averages them over the area and dates you choose, and shows the result as a map and a monthly trend.',
    objectives: [
      'Make methane data usable without specialist software.',
      'Show where concentrations are high and how they change over time.',
      'Rely only on free, open data.',
    ],
    methodIntro: 'You choose where and when to look. The tool does the averaging and mapping.',
    method: [
      { title: 'Choose', detail: 'Draw an area on the map and set the dates.', by: 'person' },
      { title: 'Retrieve', detail: 'Collect the satellite readings for that area.', by: 'machine' },
      { title: 'Average', detail: 'Calculate the mean for each map cell and month.', by: 'machine' },
      { title: 'Interpret', detail: 'Read the map and trend, then save or export a report.', by: 'person' },
    ],
    contributions: ['A simple map tool that turns open satellite readings into a regional picture of methane.'],
    limits: [
      'Satellite readings cover the whole air column, so a high value doesn’t identify a source on the ground.',
      'We have not yet compared the results with ground measurements.',
      'Estimating how much a source emits also needs wind data. We don’t report emission rates here.',
    ],
    next: ['Detect individual plumes and combine them with wind data.', 'Compare the maps with ground-based sensors.'],
    data: ['The satellite readings are open data from the Copernicus Sentinel-5P mission.'],
    publications: [],
    imageCredit: 'Base map © OpenStreetMap contributors.',
  },
  {
    id: 'first-aid-box',
    title: 'AI First Aid Box',
    summary: 'A first aid station that photographs a wound, identifies its type and dispenses the matching supplies.',
    areas: ['healthcare', 'computer-vision'],
    stage: 'Prototype',
    stageNote: 'Working prototype linking the camera, the model and the dispenser',
    finding: 'Camera, classifier and dispenser work together. No trial results to report yet.',
    facts: [
      { label: 'Input', value: 'Close-up photo of a wound' },
      { label: 'Output', value: 'Dressing or antiseptic, with on-screen guidance' },
      { label: 'Wound types', value: 'Abrasion, thermal burn, linear laceration, puncture' },
      { label: 'Hardware', value: 'Polarised close-up camera, six-bay motorised carousel' },
    ],
    problem:
      'When someone is hurt at work or at school, the people nearby often don’t know which dressing to use, and they have to decide under stress.',
    approach:
      'We put a camera, an on-device model and a motorised dispenser in one box. It looks at the wound, classifies it and turns a carousel to the right supplies.',
    objectives: [
      'Identify common minor wounds from a single close-up image.',
      'Dispense the matching sterile supplies without the user having to choose.',
      'Show clear dressing steps straight after dispensing.',
    ],
    methodIntro: 'The whole sequence runs inside the box, from the photo to the dispensed supplies.',
    method: [
      { title: 'Photograph', detail: 'A polarised close-up camera takes a glare-free image of the wound.', by: 'machine' },
      { title: 'Classify', detail: 'An on-device model outlines the wound and identifies its type.', by: 'machine' },
      { title: 'Dispense', detail: 'A motorised carousel turns to the matching supplies and releases them.', by: 'machine' },
      { title: 'Apply', detail: 'The user follows the on-screen steps to dress the wound.', by: 'person' },
    ],
    contributions: ['One working device that joins optics, wound classification and mechanical dispensing.'],
    limits: [
      'We have no classification accuracy or user trial results to report yet.',
      'It is meant for minor wounds and does not replace medical care.',
    ],
    next: ['Measure classification accuracy on a labelled set of wound images.', 'Test the box with first aiders.'],
    data: ['Wound images are sensitive health data. We don’t publish any on this site.'],
    publications: [],
    imageCredit: 'Concept render, not a photo of the prototype.',
  },
];

/** Shown in this order everywhere on the site. */
export const projects = allProjects.filter((p) => !p.hidden);

// Areas and stages with no visible project are left out, so no heading is ever empty.
export const areas = allAreas.filter((a) => projects.some((p) => p.areas.includes(a.id)));
export const stages = allStages.filter((s) => projects.some((p) => p.stage === s.name));

/** For example "Healthcare, computer vision". */
export const areaNames = (p: Project) =>
  p.areas
    .map((id) => allAreas.find((a) => a.id === id)!.name)
    .map((name, i) => (i ? name.toLowerCase() : name))
    .join(', ');

export const getProject = (id?: string) => projects.find((p) => p.id === id);

// Sample wearable numbers until Apple Health / Health Connect are wired up.
const rng = (seed: number) => { let x = seed % 2147483647 || 1; return () => (x = (x * 16807) % 2147483647) / 2147483647; };
export const series = (n: number, base: number, amp: number, sd: number, trend = 0) => {
  const r = rng(sd * 7919 + 13);
  return Array.from({ length: n }, (_, i) => +(base + trend * (i - n) + Math.sin(i / 2.3 + sd) * amp * 0.5 + (r() - 0.5) * amp).toFixed(1));
};

export const BODY = {
  ready: 78, load: 64, sleep: 86, hrv: 62, rhr: 51, resp: 14.2, steps: 6240, active: 780, resting: 1860,
  hrvBase: [54, 66] as [number, number], rhrBase: [49, 54] as [number, number],
  zones: [['Easy', 22, '#7fa8ff'], ['Steady', 31, '#7fd8c0'], ['Tempo', 18, '#f2c46d'], ['Hard', 9, '#ff9b6b'], ['Max', 3, '#ff6b8b']] as [string, number, string][],
  stages: [['Awake', 20, '#f2c46d'], ['REM', 108, '#7fd8c0'], ['Light', 268, '#7fa8ff'], ['Deep', 86, '#4a5bd4']] as [string, number, string][],
  hypno: [[2, 18], [3, 32], [2, 40], [1, 22], [2, 30], [3, 28], [2, 44], [1, 26], [0, 6], [2, 38], [3, 18], [2, 46], [1, 30], [2, 40], [1, 30], [0, 14], [2, 20]] as [number, number][],
};

export const TRENDS: Record<string, [string, string, string, number, number, number]> = {
  hrv: ['HRV', 'ms', '#7fd8c0', 60, 10, 3], rhr: ['Resting HR', 'bpm', '#ff8fa8', 52, 3, 7], sleep: ['Sleep', 'h', '#7fa8ff', 7.4, 1.2, 11],
  ready: ['Readiness', '%', '#7fd8c0', 72, 16, 5], load: ['Load', '', '#7fd8c0', 58, 20, 9], steps: ['Steps', 'k', '#7fd8c0', 8.2, 4, 13],
  resp: ['Breathing rate', '/min', '#b8eedd', 14.2, 0.8, 17], energy: ['Total energy', 'kcal', '#f2c46d', 2550, 320, 19], weight: ['Bodyweight', 'kg', '#b8eedd', 83, 1.2, 23],
};

export const hmm = (m: number) => `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`;
export const last7Labels = () => Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return 'SMTWTFS'[d.getDay()]; });

export type Person = { c: string; bio: string; since: string; wk: number; st: number; prog?: string; lifts: [string, string][]; fol: number; coach?: boolean; priv?: { all?: boolean; stats?: boolean; prog?: boolean; lifts?: boolean; posts?: boolean } };
export const PEOPLE: Record<string, Person> = {
  'Dan Hughes': { c: '#23324a', bio: 'Dad of two. Started at 96 kg in June. Chasing a 140 kg squat.', since: 'Jun 2026', wk: 96, st: 58, prog: 'Forged Strength · W9', lifts: [['Squat', '130 kg'], ['Bench', '100 kg'], ['Deadlift', '170 kg']], fol: 212 },
  'Priya Shah': { c: '#3a2a4a', bio: 'Nurse on nights. Proof you can train around shifts.', since: 'Mar 2026', wk: 140, st: 72, prog: 'Busy 3-Day', lifts: [['Squat', '85 kg'], ['Hip thrust', '140 kg']], fol: 388 },
  'Coach Will': { c: '#1f4a40', bio: 'Founder of Forged By. Coach, early riser. Building people who keep promises to themselves.', since: 'Founder', wk: 412, st: 301, coach: true, prog: 'Hypertrophy Block · W3', lifts: [['Squat', '200 kg'], ['Bench', '140 kg'], ['Deadlift', '250 kg']], fol: 2418 },
  'Jordan Lee': { c: '#2f3a2a', bio: 'Hybrid training. Half marathon in April.', since: 'Aug 2026', wk: 61, st: 19, prog: 'Hybrid Athlete · W5', lifts: [['5K', '21:40'], ['Deadlift', '160 kg']], fol: 96 },
  'Ade Okafor': { c: '#3a3020', bio: 'Getting back into it after a knee injury.', since: 'Nov 2026', wk: 12, st: 9, lifts: [], priv: { stats: false, prog: false, lifts: false }, fol: 41 },
  'Mia Brooks': { c: '#402a3a', bio: 'Powerlifting meet in March. Coffee first.', since: 'Feb 2026', wk: 180, st: 33, prog: 'Forged Strength · W11', lifts: [['Squat', '120 kg'], ['Bench', '70 kg'], ['Deadlift', '150 kg']], fol: 604 },
  'Leon Grant': { c: '#2a3a3a', bio: 'New dad, 20 minute sessions, no excuses.', since: 'Dec 2026', wk: 6, st: 6, prog: 'Home Dumbbell · W1', lifts: [], fol: 12 },
  'Tom Price': { c: '#2a3340', bio: 'Travel a lot for work. Hotel gym specialist.', since: 'Sep 2026', wk: 30, st: 4, lifts: [], priv: { all: true }, fol: 57 },
};

export type Lesson = { id: string; t: string; cat: 'Fitness' | 'Nutrition' | 'Recovery' | 'Mindset' | 'Lifestyle'; min: number; vid: boolean; body: string };
export const LCAT: Record<Lesson['cat'], string> = { Fitness: '#4ae3a6', Nutrition: '#ff9b6b', Recovery: '#7fa8ff', Mindset: '#e7a6d8', Lifestyle: '#f2c46d' };
export const LESSONS: Lesson[] = [
  { id: 'l1', t: 'Progressive overload, simply', cat: 'Fitness', min: 6, vid: true, body: 'Add a little each week: one more rep, or 2.5 kg once you hit the top of the rep range. Log every set so you know what to beat.' },
  { id: 'l2', t: 'Protein: how much and when', cat: 'Nutrition', min: 5, vid: true, body: 'Aim for about 2 g per kg of bodyweight, split over 3 to 5 meals. Each meal 30 to 50 g. Hit the daily number first; timing is a bonus.' },
  { id: 'l3', t: 'Sleep is the cheat code', cat: 'Recovery', min: 7, vid: true, body: 'Same bedtime and wake time, cool dark room, no screens for 30 minutes before bed. Seven and a half hours is the target.' },
  { id: 'l4', t: 'Standards, not motivation', cat: 'Mindset', min: 4, vid: false, body: 'Motivation comes and goes. Standards are what you do on the days you do not feel like it. Pick three you never miss.' },
  { id: 'l5', t: 'Training around a busy week', cat: 'Lifestyle', min: 5, vid: true, body: 'Three full-body sessions beat five skipped ones. Book them like meetings. If a day collapses, do 20 minutes, not zero.' },
  { id: 'l6', t: 'Bracing for heavy lifts', cat: 'Fitness', min: 6, vid: true, body: 'Big breath into your belly, brace like you are about to be punched, then move. Reset the breath every rep on heavy sets.' },
  { id: 'l7', t: 'Eating out without derailing', cat: 'Nutrition', min: 4, vid: false, body: 'Pick a protein, add veg, go easy on the sides. Look at the menu before you go. One meal never ruins a week.' },
  { id: 'l8', t: 'Deload weeks explained', cat: 'Recovery', min: 5, vid: true, body: 'Every 5 to 6 weeks drop the weight by about 10 percent. You come back stronger because your body gets to catch up.' },
];

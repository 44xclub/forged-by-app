// Sample content shipped with the app until a real backend exists.
export type Exercise = { id: string; name: string; muscle: string; cues: string[] };
export type SessionEx = { ex: string; sets: number; reps: string; kg: number; rest: number };
export type Session = { id: string; name: string; mins: number; items: SessionEx[] };
export type Programme = { id: string; name: string; weeks: number; days: number; type: string; level: string; desc: string; sessions: string[]; bg: [string, string]; icon: string };
export type Food = { id: string; name: string; unit: 'g' | 'ml' | 'serving'; per: number; label: string; kcal: number; p: number; c: number; f: number };

export const EXERCISES: Record<string, Exercise> = {
  bench: { id: 'bench', name: 'Flat barbell bench', muscle: 'Chest', cues: ['Shoulder blades pinned back', 'Bar to lower chest', 'Drive feet into the floor'] },
  incline: { id: 'incline', name: 'Incline DB press', muscle: 'Upper chest', cues: ['Bench at 30 degrees', 'Elbows at 45 degrees', 'Control the bottom'] },
  row: { id: 'row', name: 'Chest-supported row', muscle: 'Back', cues: ['Chest stays on the pad', 'Pull to the hips', 'Pause at the top'] },
  ohp: { id: 'ohp', name: 'Seated DB shoulder press', muscle: 'Shoulders', cues: ['Ribs down', 'Press slightly in front', 'Full lockout'] },
  lat: { id: 'lat', name: 'Lateral raise', muscle: 'Side delts', cues: ['Lead with the elbows', 'Stop at shoulder height', 'Slow on the way down'] },
  squat: { id: 'squat', name: 'Back squat', muscle: 'Quads', cues: ['Brace before you descend', 'Knees track the toes', 'Hit depth every rep'] },
  rdl: { id: 'rdl', name: 'Romanian deadlift', muscle: 'Hamstrings', cues: ['Soft knees', 'Push the hips back', 'Bar stays close'] },
  legpress: { id: 'legpress', name: 'Leg press', muscle: 'Quads', cues: ['Feet shoulder width', 'Full range', 'Do not lock out hard'] },
  curl: { id: 'curl', name: 'Leg curl', muscle: 'Hamstrings', cues: ['Hips down', 'Squeeze at the top', 'Slow negative'] },
  pull: { id: 'pull', name: 'Lat pulldown', muscle: 'Back', cues: ['Chest up', 'Elbows to the ribs', 'Control the return'] },
};

export const SESSIONS: Record<string, Session> = {
  ub: { id: 'ub', name: 'Upper Strength B', mins: 52, items: [
    { ex: 'bench', sets: 4, reps: '6', kg: 77.5, rest: 150 },
    { ex: 'incline', sets: 4, reps: '8-10', kg: 26, rest: 90 },
    { ex: 'row', sets: 3, reps: '10', kg: 60, rest: 90 },
    { ex: 'ohp', sets: 3, reps: '10', kg: 22, rest: 90 },
    { ex: 'lat', sets: 3, reps: '15', kg: 10, rest: 60 },
  ] },
  lb: { id: 'lb', name: 'Lower Strength A', mins: 55, items: [
    { ex: 'squat', sets: 4, reps: '5', kg: 112.5, rest: 180 },
    { ex: 'rdl', sets: 3, reps: '8', kg: 90, rest: 120 },
    { ex: 'legpress', sets: 3, reps: '12', kg: 180, rest: 90 },
    { ex: 'curl', sets: 3, reps: '12', kg: 45, rest: 60 },
  ] },
  pl: { id: 'pl', name: 'Pull and Arms', mins: 45, items: [
    { ex: 'pull', sets: 4, reps: '10', kg: 65, rest: 90 },
    { ex: 'row', sets: 3, reps: '12', kg: 55, rest: 90 },
  ] },
};

export const WEEK_PLAN: (string | null)[] = ['lb', 'ub', null, 'ub', 'lb', 'pl', null]; // Mon..Sun

export const PROGRAMMES: Programme[] = [
  { id: 'fs', name: 'Forged Strength', weeks: 12, days: 5, type: 'Strength', level: 'Intermediate', desc: 'Strength first, built around the big lifts with a conditioning finisher.', sessions: ['lb', 'ub', 'pl'], bg: ['#1d3a4a', '#141019'], icon: 'train' },
  { id: 'hy', name: 'Hybrid Athlete', weeks: 8, days: 5, type: 'Hybrid', level: 'Intermediate', desc: 'Lifting plus running. For people who want to look good and move well.', sessions: ['ub', 'lb'], bg: ['#1d5a52', '#0f1513'], icon: 'run' },
  { id: 'b3', name: 'Busy 3-Day', weeks: 0, days: 3, type: 'Strength', level: 'Beginner', desc: 'Full body, 45 minutes, for weeks when life is full.', sessions: ['lb', 'ub'], bg: ['#5a3a1d', '#15110d'], icon: 'clock' },
  { id: 'hm', name: 'Home Dumbbell', weeks: 6, days: 4, type: 'Home', level: 'Beginner', desc: 'One pair of dumbbells and a bench. Hotel friendly.', sessions: ['ub', 'lb'], bg: ['#2a3f6b', '#0f1218'], icon: 'home' },
  { id: 'sh', name: 'Shred 8', weeks: 8, days: 4, type: 'Fat loss', level: 'Intermediate', desc: 'Higher volume, short rests, daily steps. Pairs with a calorie target.', sessions: ['ub', 'lb', 'pl'], bg: ['#6b2a3f', '#180f12'], icon: 'flame' },
  { id: 'bg', name: 'Foundations', weeks: 6, days: 3, type: 'Beginner', level: 'Beginner', desc: 'Learn the main lifts with coaching cues and video on every exercise.', sessions: ['lb', 'ub'], bg: ['#4a4a52', '#111114'], icon: 'book' },
  { id: 'hp', name: 'Hypertrophy Block', weeks: 10, days: 5, type: 'Muscle', level: 'Advanced', desc: 'Upper, lower, push, pull, legs. Built to add size with smart volume.', sessions: ['ub', 'lb', 'pl'], bg: ['#1d4a42', '#0f0d18'], icon: 'train' },
  { id: 'rn', name: 'Run 10K', weeks: 8, days: 4, type: 'Hybrid', level: 'Beginner', desc: 'Couch to a strong 10K, with two short strength sessions a week.', sessions: ['lb'], bg: ['#2a5a3f', '#0d1510'], icon: 'run' },
];

export const FOODS: Food[] = [
  { id: 'yog', name: 'Greek yoghurt 0%', unit: 'g', per: 170, label: '170 g', kcal: 100, p: 17, c: 6, f: 0.7 },
  { id: 'oats', name: 'Oats', unit: 'g', per: 50, label: '50 g', kcal: 190, p: 6.5, c: 33, f: 3.5 },
  { id: 'ban', name: 'Banana', unit: 'serving', per: 1, label: '1 medium', kcal: 105, p: 1.3, c: 27, f: 0.4 },
  { id: 'whey', name: 'Whey protein', unit: 'serving', per: 1, label: '1 scoop', kcal: 120, p: 24, c: 3, f: 1.5 },
  { id: 'chk', name: 'Chicken breast', unit: 'g', per: 150, label: '150 g', kcal: 240, p: 46, c: 0, f: 5 },
  { id: 'rice', name: 'White rice, cooked', unit: 'g', per: 200, label: '200 g', kcal: 260, p: 5, c: 57, f: 0.6 },
  { id: 'sp', name: 'Sweet potato', unit: 'g', per: 200, label: '200 g', kcal: 180, p: 4, c: 41, f: 0.2 },
  { id: 'sal', name: 'Salmon fillet', unit: 'g', per: 130, label: '130 g', kcal: 270, p: 27, c: 0, f: 18 },
  { id: 'egg', name: 'Eggs', unit: 'serving', per: 1, label: '3 large', kcal: 215, p: 19, c: 1, f: 15 },
  { id: 'toast', name: 'Sourdough toast', unit: 'serving', per: 1, label: '1 slice', kcal: 120, p: 4, c: 23, f: 1 },
  { id: 'avo', name: 'Avocado', unit: 'serving', per: 1, label: 'half', kcal: 120, p: 1.5, c: 6, f: 11 },
  { id: 'beef', name: 'Lean beef mince 5%', unit: 'g', per: 150, label: '150 g', kcal: 210, p: 32, c: 0, f: 8 },
  { id: 'broc', name: 'Broccoli', unit: 'g', per: 100, label: '100 g', kcal: 35, p: 3, c: 7, f: 0.4 },
  { id: 'oil', name: 'Olive oil', unit: 'ml', per: 15, label: '1 tbsp', kcal: 120, p: 0, c: 0, f: 14 },
  { id: 'pb', name: 'Peanut butter', unit: 'g', per: 16, label: '1 tbsp', kcal: 95, p: 4, c: 3, f: 8 },
  { id: 'alm', name: 'Almonds', unit: 'g', per: 30, label: '30 g', kcal: 175, p: 6, c: 6, f: 15 },
];

export const DEFAULT_HABITS = [
  { id: 'water', label: '3 litres of water' },
  { id: 'steps', label: '8,000 steps' },
  { id: 'sleep', label: 'In bed by 10:30' },
  { id: 'protein', label: 'Hit protein' },
  { id: 'read', label: '10 pages read' },
];

export type Post = { id: string; who: string; mine?: boolean; time: string; text: string; likes: number; liked?: boolean; comments: [string, string][]; pr?: [string, string, string] };
export const POSTS: Post[] = [
  { id: 'p1', who: 'Dan Hughes', time: '2h', text: "Six months ago I couldn't bench the bar for 10. Today:", likes: 48, comments: [['Jordan Lee', 'Next stop 110']], pr: ['Bench press', '100', 'kg'] },
  { id: 'p2', who: 'Coach Will', time: '4h', text: 'Reminder: the December step challenge closes on the 31st. Two good walks this weekend and a lot of you move up the board.', likes: 31, comments: [] },
  { id: 'p3', who: 'Priya Shah', time: 'Yesterday', text: 'Hit every habit 7 days straight for the first time. Small things done daily.', likes: 57, comments: [['Coach Will', 'Standards, not motivation.']] },
];

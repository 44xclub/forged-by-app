// Realistic demo history so every screen has something to show.
import { FOODS, POSTS, Post, SESSIONS, WEEK_PLAN } from './seed';

type HistoryItem = { date: string; name: string; mins: number; volume: number; sets: number; top: Record<string, { kg: number; reps: number }> };
type FoodEntry = { food: string; qty: number };

const key = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const rand = (seed: number) => { let x = seed % 2147483647 || 1; return () => (x = (x * 16807) % 2147483647) / 2147483647; };

export function demoHistory(weeks = 10): HistoryItem[] {
  const r = rand(44), out: HistoryItem[] = [], today = new Date();
  const total = weeks * 7;
  for (let back = total; back >= 1; back--) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - back);
    const sid = WEEK_PLAN[(d.getDay() + 6) % 7];
    if (!sid || r() < 0.1) continue; // the odd missed session
    const ses = SESSIONS[sid], progress = 1 - back / total; // 0 at the start, ~1 now
    const deload = Math.floor(back / 7) % 5 === 0;
    let volume = 0, sets = 0;
    const top: HistoryItem['top'] = {};
    for (const it of ses.items) {
      const step = it.kg >= 60 ? 2.5 : 1;
      let kg = Math.round((it.kg * (0.82 + 0.18 * progress)) / step) * step;
      if (deload) kg = Math.round((kg * 0.9) / step) * step;
      const reps = parseInt(it.reps) + (r() < 0.25 ? 1 : 0);
      top[it.ex] = { kg, reps };
      for (let i = 0; i < it.sets; i++) { volume += kg * reps * (i === 0 ? 1 : 0.95); sets++; }
    }
    out.unshift({ date: key(d), name: ses.name, mins: ses.mins + Math.round(r() * 10 - 4), volume: Math.round(volume), sets, top });
  }
  return out;
}

const MEAL_PLANS: Record<string, FoodEntry[][]> = {
  Breakfast: [[{ food: 'yog', qty: 170 }, { food: 'oats', qty: 50 }, { food: 'ban', qty: 1 }], [{ food: 'egg', qty: 1 }, { food: 'toast', qty: 2 }, { food: 'avo', qty: 1 }], [{ food: 'oats', qty: 70 }, { food: 'whey', qty: 1 }, { food: 'pb', qty: 16 }]],
  Lunch: [[{ food: 'chk', qty: 180 }, { food: 'rice', qty: 200 }, { food: 'broc', qty: 100 }], [{ food: 'beef', qty: 150 }, { food: 'sp', qty: 200 }], [{ food: 'chk', qty: 150 }, { food: 'sp', qty: 250 }, { food: 'oil', qty: 10 }]],
  Dinner: [[{ food: 'sal', qty: 130 }, { food: 'rice', qty: 180 }, { food: 'broc', qty: 120 }], [{ food: 'beef', qty: 180 }, { food: 'rice', qty: 220 }], [{ food: 'chk', qty: 200 }, { food: 'sp', qty: 200 }, { food: 'broc', qty: 100 }]],
  Snacks: [[{ food: 'whey', qty: 1 }, { food: 'ban', qty: 1 }], [{ food: 'alm', qty: 30 }], [{ food: 'yog', qty: 170 }, { food: 'pb', qty: 16 }]],
};

export function demoFood(days = 21) {
  const r = rand(7), food: Record<string, Record<string, FoodEntry[]>> = {}, water: Record<string, number> = {}, t = new Date();
  for (let back = days; back >= 0; back--) {
    const d = new Date(t.getFullYear(), t.getMonth(), t.getDate() - back), k = key(d);
    const day: Record<string, FoodEntry[]> = {};
    for (const m of Object.keys(MEAL_PLANS)) {
      if (back === 0 && (m === 'Dinner' || m === 'Snacks')) { day[m] = []; continue; } // today is still in progress
      if (m === 'Snacks' && r() < 0.3) { day[m] = []; continue; }
      day[m] = MEAL_PLANS[m][Math.floor(r() * 3)].filter((e) => FOODS.some((f) => f.id === e.food));
    }
    food[k] = day;
    water[k] = back === 0 ? 1250 : 2000 + Math.round(r() * 5) * 250;
  }
  return { food, water };
}

export function demoHabits(ids: string[], days = 21) {
  const r = rand(19), out: Record<string, Record<string, boolean>> = {}, t = new Date();
  for (let back = days; back >= 1; back--) {
    const d = new Date(t.getFullYear(), t.getMonth(), t.getDate() - back), day: Record<string, boolean> = {};
    for (const id of ids) day[id] = back <= 12 ? true : r() < 0.75; // last 12 days perfect, matching the streak
    out[key(d)] = day;
  }
  out[key(t)] = { water: true, sleep: true };
  return out;
}

export const DEMO_POSTS: Post[] = [
  ...POSTS,
  { id: 'p4', who: 'Jordan Lee', time: 'Yesterday', text: 'First time squatting 140 for a clean triple. Twelve weeks ago 120 felt heavy.', likes: 64, comments: [['Dan Hughes', 'Animal'], ['Coach Will', 'Depth was perfect on all three.']], pr: ['Back squat', '140', 'kg × 3'] },
  { id: 'p5', who: 'Ade Okafor', time: '2d', text: 'Meal prep Sunday done. Chicken, rice, greens, sorted until Wednesday.', likes: 22, comments: [] },
  { id: 'p6', who: 'Mia Brooks', time: '2d', text: 'Down 6 kg since September and my deadlift has gone up 25 kg. Turns out both can happen.', likes: 91, comments: [['Priya Shah', 'This is the one!']] },
  { id: 'p7', who: 'Leon Grant', time: '3d', text: 'Anyone else find the 5:30am sessions easier once you stop negotiating with yourself?', likes: 38, comments: [['Jordan Lee', 'Lay the kit out the night before. No decisions.']] },
  { id: 'p8', who: 'Coach Will', time: '4d', text: 'Deload week for anyone on Forged Strength week 5. Drop the weight 10%, keep the reps clean, sleep more.', likes: 45, comments: [] },
  { id: 'p9', who: 'Tom Price', time: '5d', text: 'Hit 10k steps every day this week for the first time this year.', likes: 27, comments: [] },
  { id: 'p10', who: 'Dan Hughes', time: '6d', text: 'Bench 95 for 3. Getting close to the big one.', likes: 33, comments: [['Coach Will', 'Next week.']], pr: ['Bench press', '95', 'kg × 3'] },
];

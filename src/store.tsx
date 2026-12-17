import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { repo } from './data/repo';
import { DEMO_POSTS, demoFood, demoHabits, demoHistory } from './data/demo';
import { DEFAULT_HABITS, FOODS, Post, SESSIONS } from './data/seed';

export type SetLog = { kg: string; reps: string; done: boolean };
export type ActiveWorkout = { sessionId: string; name: string; startedAt: number; ex: { id: string; sets: SetLog[]; rest: number }[] };
export type FoodEntry = { food: string; qty: number }; // qty in the food's own unit
export type HistoryItem = { date: string; name: string; mins: number; volume: number; sets: number; top: Record<string, { kg: number; reps: number }> };

export type State = {
  version: 1;
  name: string;
  bio: string;
  targets: { kcal: number; p: number; c: number; f: number };
  food: Record<string, Record<string, FoodEntry[]>>; // date -> meal -> entries
  water: Record<string, number>;
  habitList: { id: string; label: string }[];
  habits: Record<string, Record<string, boolean>>; // date -> habit -> done
  streak: number;
  history: HistoryItem[];
  active: ActiveWorkout | null;
  posts: Post[];
  following: Record<string, boolean>;
  photo?: string;
  priv: { vis: 'everyone' | 'followers' | 'me'; stats: boolean; prog: boolean; lifts: boolean; posts: boolean };
  lessonsDone: Record<string, boolean>;
};

const KEY = 'forgedby/state/v2';
export const MEALS = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'];
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export const seed = (): State => {
  const { food, water } = demoFood();
  return {
    version: 1,
    name: 'Sam',
    bio: 'Forged Strength · week 6. Training before work, 4 days a week.',
    targets: { kcal: 2400, p: 180, c: 260, f: 75 },
    food,
    water,
    habitList: DEFAULT_HABITS,
    habits: demoHabits(DEFAULT_HABITS.map((h) => h.id)),
    streak: 12,
    history: demoHistory(),
    active: null,
    posts: DEMO_POSTS,
    following: { 'Coach Will': true, 'Dan Hughes': true, 'Jordan Lee': true },
    priv: { vis: 'everyone', stats: true, prog: true, lifts: true, posts: true },
    lessonsDone: { l4: true, l7: true },
  };
};

type Ctx = { s: State; ready: boolean; set: (fn: (s: State) => State) => void; reset: () => void };
const StoreCtx = createContext<Ctx | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [s, setS] = useState<State>(seed);
  const [ready, setReady] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    repo.load<State>(KEY).then((saved) => {
      if (saved && saved.version === 1) setS({ ...seed(), ...saved });
      setReady(true);
    });
  }, []);

  useEffect(() => {
    if (!ready) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => repo.save(KEY, s), 300);
  }, [s, ready]);

  const value = useMemo(() => ({ s, ready, set: (fn: (s: State) => State) => setS((prev) => fn(prev)), reset: () => setS(seed()) }), [s, ready]);
  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  const c = useContext(StoreCtx);
  if (!c) throw new Error('useStore outside StoreProvider');
  return c;
}

// ---------- Derived helpers ----------
export const foodById = (id: string) => FOODS.find((f) => f.id === id)!;
export const entryMacros = (e: FoodEntry) => {
  const f = foodById(e.food);
  const k = e.qty / f.per;
  return { kcal: f.kcal * k, p: f.p * k, c: f.c * k, f: f.f * k };
};
export const dayTotals = (s: State, d = dayKey()) => {
  const t = { kcal: 0, p: 0, c: 0, f: 0 };
  const day = s.food[d] || {};
  for (const m of Object.keys(day)) for (const e of day[m]) {
    const x = entryMacros(e);
    t.kcal += x.kcal; t.p += x.p; t.c += x.c; t.f += x.f;
  }
  return t;
};
export const habitsDone = (s: State, d = dayKey()) => s.habitList.filter((h) => s.habits[d]?.[h.id]).length;

export const startWorkout = (s: State, sessionId: string): State => {
  const ses = SESSIONS[sessionId];
  return {
    ...s,
    active: {
      sessionId, name: ses.name, startedAt: Date.now(),
      ex: ses.items.map((it) => ({ id: it.ex, rest: it.rest, sets: Array.from({ length: it.sets }, () => ({ kg: String(it.kg), reps: it.reps.split('-')[0], done: false })) })),
    },
  };
};

export const startFree = (s: State): State => ({ ...s, active: { sessionId: 'free', name: 'Off-plan session', startedAt: Date.now(), ex: [] } });
export const addExercise = (s: State, id: string): State => !s.active ? s : ({ ...s, active: { ...s.active, ex: [...s.active.ex, { id, rest: 90, sets: [{ kg: '', reps: '', done: false }, { kg: '', reps: '', done: false }, { kg: '', reps: '', done: false }] }] } });

export const finishWorkout = (s: State): State => {
  const w = s.active;
  if (!w) return s;
  let volume = 0, sets = 0;
  const top: HistoryItem['top'] = {};
  for (const e of w.ex) for (const st of e.sets) {
    if (!st.done) continue;
    const kg = parseFloat(st.kg) || 0, reps = parseInt(st.reps) || 0;
    volume += kg * reps; sets++;
    if (!top[e.id] || kg > top[e.id].kg) top[e.id] = { kg, reps };
  }
  const mins = Math.max(1, Math.round((Date.now() - w.startedAt) / 60000));
  return { ...s, active: null, history: [{ date: dayKey(), name: w.name, mins, volume, sets, top }, ...s.history] };
};

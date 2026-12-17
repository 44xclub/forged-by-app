import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { WEEK_PLAN } from '../data/seed';
import { dayKey } from '../store';
import { C } from '../theme';
import { Icon } from './Icon';
import { Btn, IconBtn, Mute, Row, Sheet, T, tap } from './ui';

const dow = (d: Date) => (d.getDay() + 6) % 7; // Mon = 0

/** One day cell. Trained = solid green, planned = dashed, today = white dot, selected = white ring. */
export function DayCell({ d, trained, selected, onPress, label, compact }: { d: Date; trained: boolean; selected: boolean; onPress: () => void; label?: string; compact?: boolean }) {
  const today = dayKey(d) === dayKey();
  const future = d > new Date() && !today;
  const planned = !trained && !!WEEK_PLAN[dow(d)] && (future || today);
  return (
    <Pressable onPress={() => { tap(); onPress(); }} accessibilityLabel={`${d.toDateString()}${trained ? ', trained' : planned ? ', planned' : ''}`} accessibilityState={{ selected }}
      style={{ flex: 1, height: compact ? 40 : 52, borderRadius: 12, alignItems: 'center', justifyContent: 'center',
        backgroundColor: trained ? C.acc : label ? C.card : 'transparent',
        borderWidth: selected ? 2 : 1, borderStyle: planned && !selected ? 'dashed' : 'solid',
        borderColor: selected ? '#fff' : trained ? C.acc : planned ? 'rgba(255,255,255,0.4)' : label ? C.line : 'transparent' }}>
      {label ? <T size={10} w="med" color={trained ? '#04140d' : C.mute}>{label}</T> : null}
      <T size={compact ? 14 : 15} w={trained || today ? 'bold' : 'reg'} color={trained ? '#04140d' : C.ink}>{d.getDate()}</T>
      {today ? <View style={{ position: 'absolute', bottom: 4, width: 4, height: 4, borderRadius: 2, backgroundColor: trained ? '#04140d' : '#fff' }} /> : null}
    </Pressable>
  );
}

export function WeekStrip({ trained, sel, onPick }: { trained: Set<string>; sel: string; onPick: (k: string) => void }) {
  const now = new Date(), mon = new Date(now.getFullYear(), now.getMonth(), now.getDate() - dow(now));
  return (
    <Row style={{ gap: 5 }}>
      {Array.from({ length: 7 }, (_, i) => {
        const d = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i), k = dayKey(d);
        return <DayCell key={k} d={d} label={'MTWTFSS'[i]} trained={trained.has(k)} selected={sel === k && k !== dayKey()} onPress={() => onPick(k)} />;
      })}
    </Row>
  );
}

export function CalendarSheet({ open, onClose, trained, sel, onPick }: { open: boolean; onClose: () => void; trained: Set<string>; sel: string; onPick: (k: string) => void }) {
  const now = new Date();
  const [m, setM] = useState(new Date(now.getFullYear(), now.getMonth(), 1));
  const first = dow(m), days = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
  const cells: (Date | null)[] = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => new Date(m.getFullYear(), m.getMonth(), i + 1))];
  while (cells.length % 7) cells.push(null);
  const count = cells.filter((d) => d && trained.has(dayKey(d))).length;
  const pick = (k: string) => { onPick(k); onClose(); };
  return (
    <Sheet open={open} onClose={onClose}>
      <Row style={{ justifyContent: 'space-between', marginBottom: 12 }}>
        <IconBtn icon="back" label="Previous month" onPress={() => setM(new Date(m.getFullYear(), m.getMonth() - 1, 1))} />
        <View style={{ alignItems: 'center' }}>
          <T size={17} w="semi">{m.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</T>
          <Mute size={12}>{count} workout{count === 1 ? '' : 's'}</Mute>
        </View>
        <IconBtn icon="chev" label="Next month" onPress={() => setM(new Date(m.getFullYear(), m.getMonth() + 1, 1))} />
      </Row>
      <Row style={{ gap: 5, marginBottom: 6 }}>{'MTWTFSS'.split('').map((l, i) => <Mute key={i} size={11} style={{ flex: 1, textAlign: 'center' }}>{l}</Mute>)}</Row>
      <View style={{ gap: 5 }}>
        {Array.from({ length: cells.length / 7 }, (_, r) => (
          <Row key={r} style={{ gap: 5 }}>
            {cells.slice(r * 7, r * 7 + 7).map((d, i) => d
              ? <DayCell key={i} compact d={d} trained={trained.has(dayKey(d))} selected={sel === dayKey(d)} onPress={() => pick(dayKey(d))} />
              : <View key={i} style={{ flex: 1, height: 40 }} />)}
          </Row>
        ))}
      </View>
      <Row style={{ justifyContent: 'center', gap: 16, marginVertical: 14 }}>
        <Row style={{ gap: 6 }}><View style={{ width: 12, height: 12, borderRadius: 3, backgroundColor: C.acc }} /><Mute size={12}>Trained</Mute></Row>
        <Row style={{ gap: 6 }}><View style={{ width: 12, height: 12, borderRadius: 3, borderWidth: 1, borderStyle: 'dashed', borderColor: 'rgba(255,255,255,0.5)' }} /><Mute size={12}>Planned</Mute></Row>
        <Row style={{ gap: 6 }}><View style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: '#fff' }} /><Mute size={12}>Today</Mute></Row>
      </Row>
      <Btn title="Jump to today" onPress={() => { setM(new Date(now.getFullYear(), now.getMonth(), 1)); pick(dayKey()); }} />
    </Sheet>
  );
}

export { Icon };

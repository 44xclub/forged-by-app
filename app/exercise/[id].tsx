import { router, useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';
import { PanResponder, View } from 'react-native';
import Svg, { Line, Polyline } from 'react-native-svg';
import { Card, Label, Mute, Row, Screen, T, tap } from '../../src/components/ui';
import { EXERCISES, SESSIONS } from '../../src/data/seed';
import { useStore } from '../../src/store';
import { C } from '../../src/theme';

type Pt = { d: Date; kg: number; reps: number; vol: number };

// Sample history until enough real sessions exist: a steady climb to the planned weight.
const sample = (id: string): Pt[] => {
  const it = Object.values(SESSIONS).flatMap((s) => s.items).find((x) => x.ex === id);
  const target = it?.kg || 50, reps = parseInt(it?.reps || '8'), sets = it?.sets || 3, step = target >= 60 ? 2.5 : 1;
  const out: Pt[] = [];
  for (let i = 0; i < 16; i++) {
    const kg = Math.round((target * 0.84 + (target * 0.16 * i) / 15) / step) * step, deload = i % 6 === 5;
    const top = deload ? Math.round((kg * 0.9) / step) * step : kg;
    out.push({ d: new Date(Date.now() - (15 - i) * 5 * 864e5), kg: top, reps, vol: top * reps * sets });
  }
  return out;
};

export default function ExerciseProgress() {
  const { id = 'bench' } = useLocalSearchParams<{ id: string }>();
  const { s } = useStore();
  const E = EXERCISES[id];
  const real: Pt[] = s.history.filter((h) => h.top[id]).reverse().map((h) => ({ d: new Date(h.date), kg: h.top[id].kg, reps: h.top[id].reps, vol: h.top[id].kg * h.top[id].reps }));
  const pts = real.length >= 3 ? real : [...sample(id), ...real];
  const [sel, setSel] = useState(pts.length - 1);
  const wRef = useRef(1), selRef = useRef(sel), nRef = useRef(pts.length);
  nRef.current = pts.length;
  const pick = (x: number) => { const i = Math.max(0, Math.min(nRef.current - 1, Math.round((x / wRef.current) * (nRef.current - 1)))); if (i !== selRef.current) { selRef.current = i; tap(); setSel(i); } };
  const pan = useRef(PanResponder.create({
    onStartShouldSetPanResponder: () => true, onMoveShouldSetPanResponder: () => true, onPanResponderTerminationRequest: () => false,
    onPanResponderGrant: (e) => pick(e.nativeEvent.locationX), onPanResponderMove: (e) => pick(e.nativeEvent.locationX),
  })).current;
  const W = 300, H = 150, mn = Math.min(...pts.map((p) => p.kg)) * 0.97, mx = Math.max(...pts.map((p) => p.kg)) * 1.03;
  const X = (i: number) => (i / (pts.length - 1)) * W, Y = (v: number) => H - 6 - ((v - mn) / (mx - mn || 1)) * (H - 12);
  const p = pts[sel], last = pts[pts.length - 1], first = pts[0];
  const dt = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

  return (
    <Screen title="Progress" back={() => router.back()}>
      <T size={20} w="med">{E?.name}</T>
      <Row style={{ gap: 28 }}>
        <View><Label>Top set</Label><T size={32} w="light">{last.kg}<T size={14} color={C.mute}> kg × {last.reps}</T></T></View>
        <View><Label>Est. 1RM</Label><T size={32} w="light">{(last.kg * (1 + last.reps / 30)).toFixed(1)}<T size={14} color={C.mute}> kg</T></T></View>
      </Row>
      <Mute style={{ color: C.acc }}>+{(last.kg - first.kg).toFixed(1)} kg since {dt(first.d)}</Mute>
      <Card>
        <Mute size={12}>{dt(p.d)}{sel === pts.length - 1 ? ' · latest' : ''} · drag across to explore</Mute>
        <T size={15} w="semi" color={C.acc} style={{ marginBottom: 10 }}>{p.kg} kg × {p.reps} <T size={14} color={C.mute}>· {Math.round(p.vol).toLocaleString('en-GB')} kg volume</T></T>
        <Row style={{ gap: 6 }}>
          <View style={{ justifyContent: 'space-between', height: H }}>{[mx, (mx + mn) / 2, mn].map((v, i) => <T key={i} size={10} color={C.acc}>{Math.round(v * 2) / 2}</T>)}</View>
          <View style={{ flex: 1, height: H }}>
            <Svg width="100%" height={H} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
              {[0, 0.5, 1].map((t) => <Line key={t} x1={0} x2={W} y1={6 + t * (H - 12)} y2={6 + t * (H - 12)} stroke="rgba(255,255,255,0.07)" />)}
              <Line x1={X(sel)} x2={X(sel)} y1={0} y2={H} stroke="rgba(255,255,255,0.3)" strokeDasharray="3 3" />
              <Polyline points={pts.map((q, i) => `${X(i)},${Y(q.kg)}`).join(' ')} fill="none" stroke={C.acc} strokeWidth={2.2} strokeLinejoin="round" />
            </Svg>
            <View style={{ position: 'absolute', left: `${(X(sel) / W) * 100}%`, top: Y(p.kg) - 5, width: 10, height: 10, marginLeft: -5, borderRadius: 5, backgroundColor: C.acc }} />
            <View {...pan.panHandlers} onLayout={(e) => { wRef.current = e.nativeEvent.layout.width; }} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} accessibilityLabel="Drag across the chart to read each session" />
          </View>
        </Row>
        <Row style={{ justifyContent: 'space-between', marginTop: 6, paddingLeft: 30 }}><Mute size={11}>{dt(first.d)}</Mute><Mute size={11}>{dt(last.d)}</Mute></Row>
      </Card>
      <Card>
        <Row style={{ paddingBottom: 8 }}>{['DATE', 'WEIGHT', 'REPS', 'VOLUME'].map((h) => <T key={h} size={10} color={C.dim} style={{ flex: 1, letterSpacing: 1 }}>{h}</T>)}</Row>
        {pts.slice().reverse().slice(0, 8).map((q, i) => (
          <Row key={i} style={{ height: 44, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.07)' }}>
            <Mute style={{ flex: 1 }}>{dt(q.d)}</Mute><T style={{ flex: 1 }}>{q.kg}</T><T style={{ flex: 1 }}>{q.reps}</T><Mute style={{ flex: 1 }}>{Math.round(q.vol).toLocaleString('en-GB')}</Mute>
          </Row>
        ))}
      </Card>
    </Screen>
  );
}

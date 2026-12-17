import { useState } from 'react';
import { View } from 'react-native';
import Svg, { Circle, Defs, Line, LinearGradient, Polygon, Polyline, Rect, Stop } from 'react-native-svg';
import { C, a } from '../theme';
import { Mute, Row, T } from './ui';

export function Gauge({ pct, color = C.acc, h = 6 }: { pct: number; color?: string; h?: number }) {
  return <View style={{ height: h, borderRadius: h, backgroundColor: 'rgba(255,255,255,0.08)', overflow: 'hidden', marginTop: 10 }}><View style={{ width: `${Math.max(0, Math.min(100, pct))}%`, height: '100%', borderRadius: h, backgroundColor: color }} /></View>;
}

let gid = 0;
export function LineChart({ v, h = 120, col = C.acc, band, avg = true }: { v: number[]; h?: number; col?: string; band?: [number, number]; avg?: boolean }) {
  const [id] = useState(() => `lc${gid++}`);
  const W = 300, all = [...v, ...(band || [])];
  const mn = Math.min(...all) * 0.97, mx = Math.max(...all) * 1.03;
  const y = (x: number) => h - 6 - ((x - mn) / (mx - mn || 1)) * (h - 12), X = (i: number) => (i / (v.length - 1)) * W;
  const pts = v.map((x, i) => `${X(i).toFixed(1)},${y(x).toFixed(1)}`).join(' ');
  const m = v.reduce((p, q) => p + q, 0) / v.length;
  return (
    <View style={{ height: h }}>
      <Svg width="100%" height={h} viewBox={`0 0 ${W} ${h}`} preserveAspectRatio="none">
        <Defs><LinearGradient id={id} x1="0" x2="0" y1="0" y2="1"><Stop offset="0" stopColor={col} stopOpacity={0.28} /><Stop offset="1" stopColor={col} stopOpacity={0} /></LinearGradient></Defs>
        {band ? <Rect x={0} y={y(band[1])} width={W} height={y(band[0]) - y(band[1])} fill={a(0.08)} /> : null}
        {avg ? <Line x1={0} x2={W} y1={y(m)} y2={y(m)} stroke="rgba(255,255,255,0.25)" strokeDasharray="3 4" /> : null}
        <Polygon points={`0,${h} ${pts} ${W},${h}`} fill={`url(#${id})`} />
        <Polyline points={pts} fill="none" stroke={col} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
      </Svg>
      <View style={{ position: 'absolute', right: -4, top: y(v[v.length - 1]) - 4, width: 8, height: 8, borderRadius: 4, backgroundColor: col }} />
    </View>
  );
}

export function BarChart({ v, labels = [], h = 110, col = C.acc }: { v: number[]; labels?: string[]; h?: number; col?: string }) {
  const mx = Math.max(...v) * 1.1;
  return (
    <Row style={{ alignItems: 'flex-end', height: h, gap: 6 }}>
      {v.map((x, i) => (
        <View key={i} style={{ flex: 1, alignItems: 'center', justifyContent: 'flex-end', height: '100%', gap: 4 }}>
          <View style={{ width: '100%', maxWidth: 26, height: (x / mx) * (h - 20), borderRadius: 7, backgroundColor: i === v.length - 1 ? col : 'rgba(255,255,255,0.12)' }} />
          <Mute size={11} style={{ color: C.dim }}>{labels[i] || ''}</Mute>
        </View>
      ))}
    </Row>
  );
}

export function Hypnogram({ segs, cols, h = 132 }: { segs: [number, number][]; cols: Record<number, string>; h?: number }) {
  const W = 300, rowH = h / 4, bh = 12, tot = segs.reduce((p, s) => p + s[1], 0);
  let acc = 0;
  const pos = segs.map(([l, m]) => { const x = (acc / tot) * W, w = (m / tot) * W; acc += m; return [x, w, l] as const; });
  return (
    <Svg width="100%" height={h} viewBox={`0 0 ${W} ${h}`} preserveAspectRatio="none">
      {[0, 1, 2, 3].map((l) => <Line key={l} x1={0} x2={W} y1={l * rowH + rowH / 2} y2={l * rowH + rowH / 2} stroke="rgba(255,255,255,0.05)" />)}
      {pos.slice(1).map(([x, , l], i) => { const pl = pos[i][2]; return <Line key={`v${i}`} x1={x} x2={x} y1={Math.min(l, pl) * rowH + rowH / 2} y2={Math.max(l, pl) * rowH + rowH / 2} stroke={cols[l]} strokeOpacity={0.45} />; })}
      {pos.map(([x, w, l], i) => <Rect key={i} x={x} y={l * rowH + rowH / 2 - bh / 2} width={Math.max(w - 0.6, 0.8)} height={bh} rx={2} fill={cols[l]} />)}
    </Svg>
  );
}

export { Circle };

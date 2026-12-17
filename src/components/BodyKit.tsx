import { router } from 'expo-router';
import { Pressable, View } from 'react-native';
import { Gauge } from './charts';
import { Card, Glass, Mute, Row, T, tap } from './ui';
import { C } from '../theme';

export function Hero({ label, v, u, pct, col, sub }: { label: string; v: React.ReactNode; u: string; pct: number; col: string; sub?: string }) {
  return (
    <Card>
      <Mute size={12}>{label}</Mute>
      <Row style={{ alignItems: 'baseline', gap: 6, marginTop: 2 }}><T size={56} w="light" style={{ letterSpacing: -1.6, lineHeight: 62 }}>{v}</T><Mute size={14}>{u}</Mute></Row>
      <Gauge pct={pct} color={col} />
      <Row style={{ justifyContent: 'space-between', marginTop: 6 }}><Mute size={11} style={{ color: C.dim }}>0</Mute>{sub ? <Mute size={11}>{sub}</Mute> : null}<Mute size={11} style={{ color: C.dim }}>100</Mute></Row>
    </Card>
  );
}

export function Stat({ label, v, u, sub, subColor, trend }: { label: string; v: React.ReactNode; u?: string; sub?: string; subColor?: string; trend?: string }) {
  const inner = (
    <Glass style={{ borderRadius: 22, padding: 14, flex: 1 }}>
      <Mute size={12}>{label}</Mute>
      <Row style={{ alignItems: 'baseline', gap: 4, marginTop: 4 }}><T size={28} w="light" style={{ letterSpacing: -0.6 }}>{v}</T>{u ? <Mute size={12}>{u}</Mute> : null}</Row>
      {sub ? <T size={12} color={subColor || C.mute} style={{ marginTop: 2 }}>{sub}</T> : null}
    </Glass>
  );
  return trend
    ? <Pressable style={{ flex: 1 }} onPress={() => { tap(); router.push({ pathname: '/body/trends', params: { k: trend } }); }}>{inner}</Pressable>
    : <View style={{ flex: 1 }}>{inner}</View>;
}

export const Grid2 = ({ children }: { children: React.ReactNode[] }) => {
  const rows: React.ReactNode[][] = [];
  children.forEach((c, i) => { if (i % 2 === 0) rows.push([]); rows[rows.length - 1].push(c); });
  return <View style={{ gap: 8 }}>{rows.map((r, i) => <Row key={i} style={{ gap: 8, alignItems: 'stretch' }}>{r}{r.length === 1 ? <View style={{ flex: 1 }} /> : null}</Row>)}</View>;
};

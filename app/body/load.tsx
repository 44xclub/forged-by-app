import { router } from 'expo-router';
import { View } from 'react-native';
import { Grid2, Hero, Stat } from '../../src/components/BodyKit';
import { BarChart, LineChart } from '../../src/components/charts';
import { Icon } from '../../src/components/Icon';
import { Card, H2, Li, List, Mute, Row, Screen, T } from '../../src/components/ui';
import { BODY, last7Labels } from '../../src/data/body';
import { C } from '../../src/theme';

const hr = Array.from({ length: 48 }, (_, i) => { const h = i / 2; let b = 58 + Math.sin(h / 3) * 4; if (h < 6.5) b = 50 + Math.sin(h) * 2; if (h >= 6.5 && h < 7.9) b = 105 + Math.sin(h * 9) * 28 + ((h * 7) % 3) * 8; if (h >= 12 && h < 12.6) b = 92; if (h >= 17.5 && h < 18.2) b = 96; return Math.round(b); });

export default function Load() {
  const zt = BODY.zones.reduce((p, z) => p + z[1], 0);
  return (
    <Screen title="Load" sub="Today" back={() => router.back()}>
      <Hero label="Load" v={BODY.load} u="/ 100" pct={BODY.load} col={C.teal} sub="Target 55 to 70" />
      <Grid2>{[
        <Stat key="e" label="Total energy" v={(BODY.active + BODY.resting).toLocaleString('en-GB')} u="kcal" sub={`${BODY.active} active · ${BODY.resting.toLocaleString('en-GB')} resting`} trend="energy" />,
        <Stat key="t" label="Training time" v="1h 23m" sub="2 sessions" />,
      ]}</Grid2>
      <Card>
        <Row style={{ justifyContent: 'space-between' }}><T size={14} w="semi">Heart rate zones</T><Mute size={12}>{zt} min</Mute></Row>
        <Row style={{ height: 10, borderRadius: 5, overflow: 'hidden', marginTop: 12, gap: 2 }}>{BODY.zones.map(([l, m, c]) => <View key={l} style={{ flex: m, backgroundColor: c }} />)}</Row>
        {BODY.zones.map(([l, m, c], i) => (
          <Row key={l} style={{ marginTop: 10, gap: 10 }}>
            <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: c }} />
            <T size={13} style={{ width: 58 }}>{l}</T><Mute size={12} style={{ width: 56, color: C.dim }}>Zone {i + 1}</Mute>
            <View style={{ flex: 1, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.08)' }}><View style={{ width: `${(m / zt) * 100}%`, height: 6, borderRadius: 3, backgroundColor: c }} /></View>
            <T size={13} w="light" style={{ width: 40, textAlign: 'right' }}>{m}m</T>
          </Row>
        ))}
      </Card>
      <Card>
        <Row style={{ justifyContent: 'space-between' }}><T size={14} w="semi">Heart rate today</T><Mute size={12}>Peak 171 · Low 47</Mute></Row>
        <View style={{ marginTop: 10 }}><LineChart v={hr} col={C.rose} avg={false} h={110} /></View>
        <Row style={{ justifyContent: 'space-between', marginTop: 6 }}>{['00:00', '06:00', '12:00', '18:00', 'Now'].map((t) => <Mute key={t} size={11} style={{ color: C.dim }}>{t}</Mute>)}</Row>
      </Card>
      <H2>Sessions</H2>
      <List>
        {[['Upper Strength B', '06:32 · 58 min', '41', 'train'], ['Walk', '17:30 · 25 min', '12', 'run']].map(([n, t, l, i]) => (
          <Li key={n} left={<Icon name={i} size={18} color={C.soft} />} title={n} sub={t} right={<Row style={{ gap: 4, alignItems: 'baseline' }}><T size={16} w="light">{l}</T><Mute size={11}>load</Mute></Row>} />
        ))}
      </List>
      <Card><T size={14} w="semi">Load, last 7 days</T><View style={{ marginTop: 10 }}><BarChart v={[52, 71, 38, 66, 58, 71, 64]} labels={last7Labels()} col={C.teal} /></View></Card>
    </Screen>
  );
}

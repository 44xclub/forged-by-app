import { router } from 'expo-router';
import { View } from 'react-native';
import { Grid2, Hero, Stat } from '../../src/components/BodyKit';
import { BarChart, Hypnogram } from '../../src/components/charts';
import { Card, Mute, Row, Screen, T } from '../../src/components/ui';
import { BODY, hmm, last7Labels } from '../../src/data/body';
import { C } from '../../src/theme';

const COLS: Record<number, string> = { 0: '#f2c46d', 1: '#7fd8c0', 2: '#7fa8ff', 3: '#4a5bd4' };

export default function Sleep() {
  const st = BODY.stages, asleep = st.slice(1).reduce((p, x) => p + x[1], 0), inbed = asleep + st[0][1];
  const wk = [7.1, 6.4, 7.9, 6.8, 7.3, 8.1, 7.7], H = 132;
  return (
    <Screen title="Sleep" sub="Last night · 22:48 to 06:50" back={() => router.back()}>
      <Hero label="Sleep score" v={BODY.sleep} u="%" pct={BODY.sleep} col={C.blue} sub="7-night avg 81%" />
      <Grid2>{[
        <Stat key="b" label="In bed" v={hmm(inbed)} sub="22:48 to 06:50" />,
        <Stat key="a" label="Asleep" v={hmm(asleep)} sub="Goal 7h 30m" subColor={C.acc} trend="sleep" />,
      ]}</Grid2>
      <Card>
        <Row style={{ justifyContent: 'space-between' }}><T size={14} w="semi">Stages</T><Mute size={12}>22:48 to 06:50</Mute></Row>
        <Row style={{ gap: 10, marginTop: 12, alignItems: 'stretch' }}>
          <View style={{ width: 42 }}>{['Awake', 'REM', 'Light', 'Deep'].map((x) => <View key={x} style={{ height: H / 4, justifyContent: 'center' }}><Mute size={11}>{x}</Mute></View>)}</View>
          <View style={{ flex: 1 }}>
            <Hypnogram segs={BODY.hypno} cols={COLS} h={H} />
            <Row style={{ justifyContent: 'space-between', marginTop: 6 }}>{['23:00', '01:00', '03:00', '05:00', '07:00'].map((t) => <Mute key={t} size={11} style={{ color: C.dim }}>{t}</Mute>)}</Row>
          </View>
        </Row>
        <View style={{ marginTop: 14, borderTopWidth: 1, borderTopColor: C.line }}>
          {st.map(([l, m, c]) => (
            <Row key={l} style={{ height: 44, gap: 10, borderBottomWidth: 1, borderBottomColor: C.line }}>
              <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: c }} />
              <T size={14} style={{ width: 56 }}>{l}</T>
              <View style={{ flex: 1, height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.08)' }}><View style={{ width: `${Math.round((m / inbed) * 100)}%`, height: 4, borderRadius: 2, backgroundColor: c }} /></View>
              <T size={14} w="light" style={{ width: 64, textAlign: 'right' }}>{hmm(m)}</T>
              <Mute size={12} style={{ width: 34, textAlign: 'right', color: C.dim }}>{Math.round((m / inbed) * 100)}%</Mute>
            </Row>
          ))}
        </View>
      </Card>
      <Grid2>{[
        <Stat key="f" label="Fell asleep in" v="9" u="min" sub="Last night" />,
        <Stat key="b" label="Sleep balance" v="+42" u="min" sub="This week" subColor={C.acc} />,
        <Stat key="l" label="Lowest HR" v="46" u="bpm" sub="at 03:12" trend="rhr" />,
        <Stat key="c" label="Consistency" v="91" u="%" sub="Bedtime ± 18 min" />,
      ]}</Grid2>
      <Card>
        <Row style={{ justifyContent: 'space-between' }}><T size={14} w="semi">Last 7 nights</T><Mute size={12}>avg {(wk.reduce((a, b) => a + b) / 7).toFixed(1)} h</Mute></Row>
        <View style={{ marginTop: 10 }}><BarChart v={wk} labels={last7Labels()} col={C.blue} /></View>
      </Card>
    </Screen>
  );
}

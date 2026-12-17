import { router } from 'expo-router';
import { Grid2, Hero, Stat } from '../../src/components/BodyKit';
import { LineChart } from '../../src/components/charts';
import { Card, H2, Li, List, Mute, Row, T } from '../../src/components/ui';
import { BODY, series } from '../../src/data/body';
import { Screen } from '../../src/components/ui';
import { C } from '../../src/theme';
import { View } from 'react-native';

export default function Readiness() {
  const hrv = series(30, 60, 10, 3), rhr = series(30, 52, 3, 7);
  const ago = new Date(Date.now() - 29 * 864e5).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  return (
    <Screen title="Readiness" sub="Today" back={() => router.back()}>
      <Hero label="Readiness" v={BODY.ready} u="%" pct={BODY.ready} col={C.teal} sub="30-day avg 71%" />
      <Grid2>{[
        <Stat key="h" label="HRV" v={BODY.hrv} u="ms" sub="Normal 54 to 66" subColor={C.acc} trend="hrv" />,
        <Stat key="r" label="Resting HR" v={BODY.rhr} u="bpm" sub="Normal 49 to 54" subColor={C.acc} trend="rhr" />,
      ]}</Grid2>
      <Card>
        <Row style={{ justifyContent: 'space-between' }}><T size={14} w="semi">HRV · 30 days</T><Mute size={12}>Shaded = your normal range</Mute></Row>
        <View style={{ marginTop: 10 }}><LineChart v={hrv} col={C.teal} band={BODY.hrvBase} /></View>
        <Row style={{ justifyContent: 'space-between', marginTop: 6 }}><Mute size={11}>{ago}</Mute><Mute size={11}>Today</Mute></Row>
      </Card>
      <Card>
        <Row style={{ justifyContent: 'space-between' }}><T size={14} w="semi">Resting HR · 30 days</T><Mute size={12}>avg {Math.round(rhr.reduce((a, b) => a + b) / 30)} bpm</Mute></Row>
        <View style={{ marginTop: 10 }}><LineChart v={rhr} col={C.rose} band={BODY.rhrBase} /></View>
      </Card>
      <H2>Contributors</H2>
      <List>
        {[['Sleep', '86% · 7h 42m', '+'], ['HRV', '62 ms', '+'], ['Resting HR', '51 bpm', '+'], ["Yesterday's load", '71', '−']].map(([l, v, sg]) => (
          <Li key={l} left={<View style={{ width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center', backgroundColor: sg === '+' ? 'rgba(74,227,166,0.15)' : 'rgba(184,238,221,0.12)' }}><T size={13} w="bold" color={sg === '+' ? C.acc : C.soft}>{sg}</T></View>} title={l} right={v} />
        ))}
      </List>
    </Screen>
  );
}

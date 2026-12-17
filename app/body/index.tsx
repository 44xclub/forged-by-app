import { router } from 'expo-router';
import { Alert, View } from 'react-native';
import { Grid2, Stat } from '../../src/components/BodyKit';
import { Gauge } from '../../src/components/charts';
import { Icon } from '../../src/components/Icon';
import { Card, H2, Li, List, Mute, Row, Screen, T, Tile } from '../../src/components/ui';
import { BODY } from '../../src/data/body';
import { C } from '../../src/theme';

const today = () => new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });

export default function Body() {
  const R: [string, string, number, string, string][] = [['readiness', 'Readiness', BODY.ready, C.teal, '%'], ['load', 'Load', BODY.load, C.teal, ''], ['sleep', 'Sleep', BODY.sleep, C.blue, '%']];
  return (
    <Screen title="Body" sub={`Today, ${today()}`} back={() => router.back()}>
      <Row style={{ gap: 8 }}>
        {R.map(([k, l, v, c, u]) => (
          <Tile key={k} label={l} value={<T size={30} w="light">{v}<T size={12} color={C.mute}>{u}</T></T>} onPress={() => router.push(`/body/${k}` as never)}>
            <View style={{ alignSelf: 'stretch' }}><Gauge pct={v} color={c} h={4} /></View>
          </Tile>
        ))}
      </Row>
      <H2>Vitals</H2>
      <Grid2>{[
        <Stat key="h" label="HRV" v={BODY.hrv} u="ms" sub="↑ 4 vs normal" subColor={C.acc} trend="hrv" />,
        <Stat key="r" label="Resting HR" v={BODY.rhr} u="bpm" sub="↓ 2 vs normal" subColor={C.acc} trend="rhr" />,
        <Stat key="b" label="Breathing rate" v={BODY.resp} u="/min" sub="Normal 13 to 15" trend="resp" />,
        <Stat key="s" label="Steps" v={BODY.steps.toLocaleString('en-GB')} sub="62% of 10k" trend="steps" />,
      ]}</Grid2>
      <Card onPress={() => router.push('/body/trends')} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <Icon name="chart" size={20} />
        <View style={{ flex: 1 }}><T size={14} w="semi">Trends</T><Mute size={12}>See any metric over 7, 30 or 90 days</Mute></View>
        <Icon name="chev" size={14} color={C.dim} />
      </Card>
      <H2>Devices</H2>
      <List>
        {[['Apple Health', 'Connected', true], ['Garmin', 'Connect', false], ['Whoop', 'Connect', false], ['Oura', 'Connect', false]].map(([n, st, ok]) => (
          <Li key={String(n)} left={<Icon name="watch" size={18} />} title={String(n)} right={<T size={13} color={ok ? C.acc : C.soft}>{String(st)}</T>}
            onPress={() => Alert.alert(String(n), ok ? 'Reading steps, sleep and heart rate.' : 'Device connections arrive in the next build.')} />
        ))}
      </List>
      <Mute size={12} style={{ color: C.dim }}>Sample numbers. In the real app these come from Apple Health, Health Connect, Garmin and other wearables.</Mute>
    </Screen>
  );
}

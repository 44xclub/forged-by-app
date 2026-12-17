import { router } from 'expo-router';
import { Alert, Platform, Pressable, View } from 'react-native';
import { Icon } from '../../src/components/Icon';
import { Avatar, Card, Label, Mute, Row, Screen, T, s as us } from '../../src/components/ui';
import { EXERCISES } from '../../src/data/seed';
import { useStore } from '../../src/store';
import { C } from '../../src/theme';

export default function You() {
  const { s, reset } = useStore();
  const doReset = () => Platform.OS === 'web' ? reset() : Alert.alert('Reset demo data?', 'Everything you have logged is replaced with fresh sample data.', [{ text: 'Cancel', style: 'cancel' }, { text: 'Reset', style: 'destructive', onPress: reset }]);
  const best: Record<string, { kg: number; reps: number }> = {};
  for (const h of s.history) for (const [id, v] of Object.entries(h.top)) if (!best[id] || v.kg > best[id].kg) best[id] = v;
  const lifts = ['bench', 'squat', 'rdl', 'row'].map((id) => [id, best[id]] as const);

  return (
    <Screen title="You">
      <Row style={{ gap: 12 }}>
        <Avatar name={s.name} size={56} />
        <View style={{ flex: 1 }}><T size={20} w="semi">{s.name}</T><Mute>{s.bio || 'Forged Strength · week 6'}</Mute></View>
      </Row>
      <Row style={{ gap: 8 }}>
        {[['Workouts', String(s.history.length)], ['Streak', `${s.streak}d`], ['Volume', `${Math.round(s.history.reduce((n, h) => n + h.volume, 0) / 1000)}t`]].map(([l, v]) => (
          <Card key={l} style={{ flex: 1, padding: 12 }}><Mute size={11}>{l}</Mute><T size={22} w="light">{v}</T></Card>
        ))}
      </Row>
      <Card>
        <Label>Best lifts</Label>
        {lifts.map(([id, b]) => (
          <Pressable key={id} style={us.li} onPress={() => router.push({ pathname: '/exercise/[id]', params: { id } })}>
            <T style={{ flex: 1 }}>{EXERCISES[id].name}</T>
            <Mute>{b ? `${b.kg} kg × ${b.reps}` : 'Not logged yet'}</Mute>
            <Icon name="chev" size={14} color={C.dim} />
          </Pressable>
        ))}
      </Card>
      <Card>
        <Label>History</Label>
        {s.history.length ? s.history.slice(0, 10).map((h, i) => (
          <Row key={i} style={us.li}>
            <View style={{ flex: 1 }}><T size={14}>{h.name}</T><Mute size={12}>{new Date(h.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })} · {h.mins} min · {h.sets} sets</Mute></View>
            <Mute>{Math.round(h.volume).toLocaleString('en-GB')} kg</Mute>
          </Row>
        )) : <Mute style={{ marginTop: 8 }}>Finish a workout and it shows up here.</Mute>}
      </Card>
      <Card>
        <T w="semi" size={16}>Want a coach in your corner?</T>
        <Mute style={{ marginTop: 2 }}>1:1 coaching with Will: a programme built for you, weekly check-ins and direct chat.</Mute>
      </Card>
      <Pressable onPress={doReset} style={{ alignSelf: 'center', padding: 10 }}><Mute size={12}>Reset demo data</Mute></Pressable>
    </Screen>
  );
}

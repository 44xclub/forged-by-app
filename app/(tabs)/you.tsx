import { router } from 'expo-router';
import { Alert, Platform, Pressable, View } from 'react-native';
import { Icon } from '../../src/components/Icon';
import { Avatar, Btn, Card, H2, Li, List, Mute, Row, Screen, T, Tile } from '../../src/components/ui';
import { BODY, LESSONS } from '../../src/data/body';
import { EXERCISES } from '../../src/data/seed';
import { useStore } from '../../src/store';
import { C } from '../../src/theme';

export default function You() {
  const { s, reset } = useStore();
  const doReset = () => Platform.OS === 'web' ? reset() : Alert.alert('Reset demo data?', 'Everything you have logged is replaced with fresh sample data.', [{ text: 'Cancel', style: 'cancel' }, { text: 'Reset', style: 'destructive', onPress: reset }]);
  const best: Record<string, { kg: number; reps: number }> = {};
  for (const h of s.history) for (const [id, v] of Object.entries(h.top)) if (!best[id] || v.kg > best[id].kg) best[id] = v;
  const vol = s.history.reduce((n, h) => n + h.volume, 0);
  const learnt = LESSONS.filter((l) => s.lessonsDone[l.id]).length;

  return (
    <Screen title="You" right={<Btn small icon="edit" title="Edit" onPress={() => router.push('/edit-profile')} />}>
      <Pressable onPress={() => router.push({ pathname: '/profile/[name]', params: { name: 'me' } })} style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}>
        <Row style={{ gap: 14 }}>
          <Avatar name={s.name} size={64} photo={s.photo} />
          <View style={{ flex: 1 }}>
            <T size={20} w="semi">{s.name}</T>
            <Mute numberOfLines={2}>{s.bio}</Mute>
            <T size={12} w="semi" color={C.soft} style={{ marginTop: 4 }}>View profile</T>
          </View>
          <Icon name="chev" size={16} color={C.dim} />
        </Row>
      </Pressable>
      <Row style={{ gap: 8 }}>
        <Tile center label="Workouts" value={s.history.length} />
        <Tile center label="Streak" value={s.streak} unit="d" />
        <Tile center label="Volume" value={Math.round(vol / 1000)} unit="t" />
      </Row>
      <List>
        <Li left={<Icon name="pulse" size={18} color={C.soft} />} title="Body" sub="Readiness, load, sleep, trends" right={`${BODY.ready}%`} onPress={() => router.push('/body')} />
        <Li left={<Icon name="book" size={18} color={C.soft} />} title="Education" sub={`${learnt} of ${LESSONS.length} lessons completed`} onPress={() => router.push('/learn')} />
        <Li left={<Icon name="food" size={18} color={C.soft} />} title="Nutrition targets" sub={`${s.targets.kcal.toLocaleString('en-GB')} kcal · ${s.targets.p}g protein`} onPress={() => router.push('/nutrition')} />
        <Li left={<Icon name="users" size={18} color={C.soft} />} title="Privacy" sub={s.priv.vis === 'me' ? 'Only you' : s.priv.vis === 'followers' ? 'Followers' : 'Everyone'} onPress={() => router.push('/edit-profile')} />
      </List>
      <H2>Best lifts</H2>
      <List>
        {['bench', 'squat', 'rdl', 'row'].map((id) => (
          <Li key={id} title={EXERCISES[id].name} right={best[id] ? <T size={15} w="light">{best[id].kg} kg × {best[id].reps}</T> : 'Not logged yet'} onPress={() => router.push({ pathname: '/exercise/[id]', params: { id } })} />
        ))}
      </List>
      <H2>History</H2>
      <List>
        {s.history.slice(0, 8).map((h, i) => (
          <Li key={i} title={h.name} sub={`${new Date(h.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })} · ${h.mins} min · ${h.sets} sets`} right={`${Math.round(h.volume).toLocaleString('en-GB')} kg`} />
        ))}
      </List>
      <Card style={{ borderColor: 'rgba(74,227,166,0.35)' }}>
        <T w="semi" size={16}>Want a coach in your corner?</T>
        <Mute style={{ marginTop: 2 }}>1:1 coaching with Will: a programme built for you, weekly check-ins and direct chat.</Mute>
        <Btn kind="primary" title="Apply for 1:1 coaching" style={{ marginTop: 10 }} onPress={() => Alert.alert('Thanks', 'Applications open with the full launch. Will is notified.')} />
      </Card>
      <Pressable onPress={doReset} style={{ alignSelf: 'center', padding: 10 }}><Mute size={12}>Reset demo data</Mute></Pressable>
    </Screen>
  );
}

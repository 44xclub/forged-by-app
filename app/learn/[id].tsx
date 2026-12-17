import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { Icon } from '../../src/components/Icon';
import { Pill, Thumb } from '../../src/components/Learn';
import { Avatar, Btn, Card, Mute, Row, Screen, T } from '../../src/components/ui';
import { LCAT, LESSONS } from '../../src/data/body';
import { useStore } from '../../src/store';

export default function LessonPage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { s, set } = useStore();
  const l = LESSONS.find((x) => x.id === id) || LESSONS[0];
  const done = !!s.lessonsDone[l.id];
  const [lead, ...pts] = l.body.split('. ').map((x) => x.replace(/\.$/, '')).filter(Boolean);
  return (
    <Screen title="" back={() => router.back()}>
      <Thumb l={l} big />
      <Row style={{ gap: 8 }}><Pill cat={l.cat} /><Mute size={12}>{l.min} min {l.vid ? 'video' : 'read'}</Mute>{done ? <T size={12} color={LCAT.Fitness}>· Completed</T> : null}</Row>
      <T size={26} w="med" style={{ letterSpacing: -0.6, lineHeight: 30 }}>{l.t}</T>
      <Row style={{ gap: 8 }}><Avatar name="Coach Will" size={24} color="#1f4a40" /><Mute>Coach Will · Everyone</Mute></Row>
      <T size={16} style={{ lineHeight: 25 }} color="#b6bab8">{lead}.</T>
      {pts.length ? (
        <Card>
          <Mute size={11} style={{ letterSpacing: 1.2, marginBottom: 8 }}>KEY POINTS</Mute>
          {pts.map((p) => <Row key={p} style={{ gap: 10, alignItems: 'flex-start', marginBottom: 8 }}><View style={{ marginTop: 2 }}><Icon name="check" size={16} color={LCAT[l.cat]} stroke={2.2} /></View><T size={14} style={{ flex: 1, lineHeight: 21 }}>{p}.</T></Row>)}
        </Card>
      ) : null}
      <Btn kind={done ? 'glass' : 'primary'} title={done ? 'Completed · undo' : 'Mark as complete'} onPress={() => set((x) => ({ ...x, lessonsDone: { ...x.lessonsDone, [l.id]: !done } }))} />
    </Screen>
  );
}

import { router } from 'expo-router';
import { Pressable, View } from 'react-native';
import { Icon } from '../../src/components/Icon';
import { Bar, Btn, Card, Label, Mute, Row, Screen, T, s as us } from '../../src/components/ui';
import { EXERCISES, SESSIONS, WEEK_PLAN } from '../../src/data/seed';
import { dayKey, dayTotals, habitsDone, startWorkout, useStore } from '../../src/store';
import { C, a } from '../../src/theme';

const greet = () => { const h = new Date().getHours(); return h < 12 ? 'Morning' : h < 18 ? 'Afternoon' : 'Evening'; };

export default function Today() {
  const { s, set } = useStore();
  const now = new Date();
  const dow = (now.getDay() + 6) % 7; // Mon = 0
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - dow);
  const todaySes = WEEK_PLAN[dow];
  const ses = todaySes ? SESSIONS[todaySes] : null;
  const t = dayTotals(s);
  const done = habitsDone(s);
  const trainedOn = new Set(s.history.map((h) => h.date));

  return (
    <Screen>
      <View>
        <Mute size={12}>{now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' })}</Mute>
        <T size={26} w="med" style={{ letterSpacing: -0.5 }}>{greet()}, {s.name}</T>
      </View>

      <Row style={{ gap: 4 }}>
        {Array.from({ length: 7 }, (_, i) => {
          const d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
          const k = dayKey(d), isToday = i === dow, trained = trainedOn.has(k), planned = !!WEEK_PLAN[i] && i > dow;
          return (
            <View key={i} style={{ flex: 1, alignItems: 'center', paddingVertical: 6, borderRadius: 12, borderWidth: 1,
              borderStyle: planned ? 'dashed' : 'solid',
              borderColor: trained ? C.acc : planned ? 'rgba(255,255,255,0.35)' : C.line,
              backgroundColor: trained ? C.acc : C.card }}>
              <T size={11} color={trained ? '#04140d' : C.mute}>{'MTWTFSS'[i]}</T>
              <T size={15} w={isToday || trained ? 'bold' : 'reg'} color={trained ? '#04140d' : C.ink}>{d.getDate()}</T>
              {isToday ? <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: trained ? '#04140d' : '#fff', marginTop: 2 }} /> : <View style={{ height: 6 }} />}
            </View>
          );
        })}
      </Row>

      {s.active ? (
        <Card style={{ borderColor: a(0.45), backgroundColor: a(0.1) }} onPress={() => router.push('/workout')}>
          <Label>In progress</Label>
          <T size={18} w="semi" style={{ marginTop: 4 }}>{s.active.name}</T>
          <Mute>Tap to carry on</Mute>
        </Card>
      ) : ses ? (
        <Card>
          <Mute size={12}>Today · {ses.mins} min</Mute>
          <T size={22} w="med" style={{ marginTop: 2, marginBottom: 6 }}>{ses.name}</T>
          {ses.items.slice(0, 3).map((it) => (
            <Row key={it.ex} style={us.li}><T style={{ flex: 1 }}>{EXERCISES[it.ex].name}</T><Mute>{it.sets} × {it.reps}</Mute></Row>
          ))}
          {ses.items.length > 3 ? <Mute style={{ marginTop: 8 }}>+{ses.items.length - 3} more</Mute> : null}
          <Btn kind="solid" title="Start workout" style={{ marginTop: 12 }} onPress={() => { set((x) => startWorkout(x, ses.id)); router.push('/workout'); }} />
        </Card>
      ) : (
        <Card><T size={18} w="semi">Rest day</T><Mute>Walk, stretch, sleep well.</Mute></Card>
      )}

      <Card onPress={() => router.push('/nutrition')}>
        <Row style={{ justifyContent: 'space-between' }}><Label>Nutrition</Label><Icon name="chev" size={14} color={C.dim} /></Row>
        <Row style={{ alignItems: 'flex-end', gap: 6, marginTop: 6 }}>
          <T size={30} w="light">{Math.round(t.kcal).toLocaleString('en-GB')}</T>
          <Mute style={{ marginBottom: 6 }}>/ {s.targets.kcal.toLocaleString('en-GB')} kcal</Mute>
        </Row>
        <Row style={{ gap: 10, marginTop: 10 }}>
          {([['Protein', t.p, s.targets.p, C.acc], ['Carbs', t.c, s.targets.c, C.blue], ['Fat', t.f, s.targets.f, C.pink]] as const).map(([l, v, tg, col]) => (
            <View key={l} style={{ flex: 1, gap: 4 }}><Mute size={12}>{l} {Math.round(v)}/{tg}g</Mute><Bar pct={(v / tg) * 100} color={col} /></View>
          ))}
        </Row>
      </Card>

      <Card onPress={() => router.push('/habits')}>
        <Row style={{ justifyContent: 'space-between' }}>
          <View><Label>Habits</Label><T size={16} w="semi" style={{ marginTop: 4 }}>{done} of {s.habitList.length} done</T></View>
          {done === s.habitList.length && s.habitList.length ? (
            <View style={{ paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, backgroundColor: a(0.15) }}><T size={12} w="semi" color={C.acc}>Complete</T></View>
          ) : <Mute>Streak {s.streak}</Mute>}
        </Row>
        <View style={{ marginTop: 10 }}><Bar pct={(done / Math.max(1, s.habitList.length)) * 100} /></View>
      </Card>

      {s.history[0] ? (
        <Pressable onPress={() => router.push('/you')}>
          <Mute style={{ paddingHorizontal: 2 }}>Last session: {s.history[0].name} · {Math.round(s.history[0].volume).toLocaleString('en-GB')} kg moved</Mute>
        </Pressable>
      ) : null}
    </Screen>
  );
}

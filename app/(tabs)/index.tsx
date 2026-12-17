import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { CalendarSheet, WeekStrip } from '../../src/components/Calendar';
import { Icon } from '../../src/components/Icon';
import { Bar, Btn, Card, Flag, Glass, Li, List, Logo, Mute, Row, Screen, T, Tile, tap } from '../../src/components/ui';
import { BODY, LCAT, LESSONS } from '../../src/data/body';
import { SESSIONS, WEEK_PLAN } from '../../src/data/seed';
import { dayKey, dayTotals, habitsDone, startWorkout, useStore } from '../../src/store';
import { C } from '../../src/theme';

const greet = () => { const h = new Date().getHours(); return h < 12 ? 'Morning' : h < 18 ? 'Afternoon' : 'Evening'; };
const fmt = (n: number) => Math.round(n).toLocaleString('en-GB');
const parse = (k: string) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };

export default function Today() {
  const { s, set } = useStore();
  const [sel, setSel] = useState(dayKey());
  const [cal, setCal] = useState(false);
  const today = dayKey(), isToday = sel === today, selD = parse(sel);
  const trained = new Set(s.history.map((h) => h.date));

  const header = (
    <Row style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <View style={{ flex: 1 }}>
        <Pressable onPress={() => { tap(); setCal(true); }} accessibilityLabel="Open calendar" style={{ flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 4, alignSelf: 'flex-start' }}>
          <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: C.acc }} />
          <Mute size={13}>{selD.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' })}{isToday ? ` · Day ${s.streak}` : ''}</Mute>
          <Icon name="down" size={14} color={C.mute} />
        </Pressable>
        <T size={28} w="med" style={{ letterSpacing: -0.6 }}>{isToday ? `${greet()}, ${s.name}` : selD < new Date() ? 'Looking back' : 'Coming up'}</T>
      </View>
      <Logo size={36} />
    </Row>
  );

  return (
    <Screen>
      {header}
      <WeekStrip trained={trained} sel={sel} onPick={setSel} />
      {isToday ? <TodayBody /> : <PastDay k={sel} back={() => setSel(today)} />}
      <CalendarSheet open={cal} onClose={() => setCal(false)} trained={trained} sel={sel} onPick={setSel} />
    </Screen>
  );

  function TodayBody() {
    const dow = (new Date().getDay() + 6) % 7, sid = WEEK_PLAN[dow], ses = sid ? SESSIONS[sid] : null;
    const done = s.history.find((h) => h.date === today);
    const t = dayTotals(s), hd = habitsDone(s), hn = s.habitList.length;
    const lesson = LESSONS.find((l) => !s.lessonsDone[l.id]);
    return (
      <>
        {s.active ? (
          <Card onPress={() => router.push('/workout')} style={{ borderColor: 'rgba(74,227,166,0.45)' }}>
            <Row style={{ justifyContent: 'space-between' }}><Mute size={12}>In progress</Mute><Flag ok>Live</Flag></Row>
            <T size={19} w="med" style={{ marginTop: 2 }}>{s.active.name}</T>
            <Btn kind="primary" title="Resume workout" style={{ marginTop: 10 }} onPress={() => router.push('/workout')} />
          </Card>
        ) : ses ? (
          <Card>
            <Row style={{ justifyContent: 'space-between' }}><Mute size={12}>{done ? 'Done today' : "Today's session"}</Mute><T size={12} color={C.soft}>Forged Strength · Week 6</T></Row>
            <T size={19} w="med" style={{ marginTop: 2, marginBottom: 10 }}>{ses.name}</T>
            <Glass style={{ borderRadius: 14, flexDirection: 'row', paddingVertical: 8 }}>
              {[[String(ses.items.length), 'Exercises'], [String(done ? done.mins : ses.mins), 'Minutes'], [done ? `${fmt(done.volume / 1000)}t` : '3', done ? 'Volume' : 'PR chances']].map(([v, l], i) => (
                <View key={l} style={{ flex: 1, alignItems: 'center', borderLeftWidth: i ? 1 : 0, borderLeftColor: C.line }}><T size={22} w="light">{v}</T><Mute size={11}>{l}</Mute></View>
              ))}
            </Glass>
            {done
              ? <Btn title="See your history" style={{ marginTop: 10 }} onPress={() => router.push('/you')} />
              : <Btn kind="primary" title="Start workout" style={{ marginTop: 10 }} onPress={() => { set((x) => startWorkout(x, ses.id)); router.push('/workout'); }} />}
          </Card>
        ) : (
          <Card>
            <Mute size={12}>Rest day</Mute>
            <T size={19} w="med" style={{ marginTop: 2 }}>Recover well</T>
            <Mute style={{ marginTop: 2 }}>Walk, stretch and get to bed on time.</Mute>
            <Btn title="Log an off-plan session" style={{ marginTop: 10 }} onPress={() => router.push('/log')} />
          </Card>
        )}

        <Row style={{ gap: 8 }}>
          <Tile label="Protein" value={Math.round(t.p)} unit={`/${s.targets.p}g`} onPress={() => router.push('/nutrition')}><View style={{ alignSelf: 'stretch', marginTop: 6 }}><Bar pct={(t.p / s.targets.p) * 100} /></View></Tile>
          <Tile label="Sleep" value="7:42" sub={<T size={11} color={C.acc}>Score {BODY.sleep}%</T>} onPress={() => router.push('/body/sleep')} />
          <Tile label="Steps" value="6.2k" onPress={() => router.push('/body/load')}><View style={{ alignSelf: 'stretch', marginTop: 6 }}><Bar pct={62} /></View></Tile>
        </Row>

        <List>
          <Li title="Calories" right={`${fmt(t.kcal)} / ${fmt(s.targets.kcal)}`} onPress={() => router.push('/nutrition')} />
          <Li title="Habits" right={<Row style={{ gap: 6 }}>{hd === hn && hn ? <Flag ok>Complete</Flag> : null}<Mute>{hd} of {hn} · <T size={13} color={C.soft}>streak {s.streak}</T></Mute></Row>} onPress={() => router.push('/habits')} />
          <Li title="Body" right={`Readiness ${BODY.ready}%`} onPress={() => router.push('/body')} />
          <Li title="Community" right="128 trained today" onPress={() => router.push('/community')} />
        </List>

        {lesson ? (
          <Card onPress={() => router.push({ pathname: '/learn/[id]', params: { id: lesson.id } })} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.08)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.22)', alignItems: 'center', justifyContent: 'center' }}><Icon name="play" size={16} /></View>
            <View style={{ flex: 1 }}><T size={12} color={LCAT[lesson.cat]}>Today's lesson · {lesson.min} min</T><T size={14} w="semi">{lesson.t}</T></View>
            <Icon name="chev" size={16} color={C.dim} />
          </Card>
        ) : null}
      </>
    );
  }
}

function PastDay({ k, back }: { k: string; back: () => void }) {
  const { s } = useStore();
  const d = parse(k), future = d > new Date();
  const w = s.history.find((h) => h.date === k);
  const t = dayTotals(s, k), hd = habitsDone(s, k), hn = s.habitList.length;
  const plan = WEEK_PLAN[(d.getDay() + 6) % 7];
  return (
    <>
      <Card>
        <Mute size={12}>{w ? 'Workout' : future ? 'Planned' : 'No workout logged'}</Mute>
        <T size={19} w="med" style={{ marginTop: 2, marginBottom: w ? 10 : 0 }}>{w ? w.name : plan ? SESSIONS[plan].name : 'Rest day'}</T>
        {w ? (
          <Glass style={{ borderRadius: 14, flexDirection: 'row', paddingVertical: 8 }}>
            {[[String(w.mins), 'Minutes'], [String(w.sets), 'Sets'], [`${(w.volume / 1000).toFixed(1)}t`, 'Volume']].map(([v, l], i) => (
              <View key={l} style={{ flex: 1, alignItems: 'center', borderLeftWidth: i ? 1 : 0, borderLeftColor: C.line }}><T size={22} w="light">{v}</T><Mute size={11}>{l}</Mute></View>
            ))}
          </Glass>
        ) : null}
      </Card>
      {!future ? (
        <List>
          <Li title="Calories" right={`${fmt(t.kcal)} / ${fmt(s.targets.kcal)}`} />
          <Li title="Protein" right={`${Math.round(t.p)} / ${s.targets.p} g`} />
          <Li title="Habits" right={<Row style={{ gap: 6 }}>{hd === hn && hn ? <Flag ok>Complete</Flag> : null}<Mute>{hd} of {hn}</Mute></Row>} />
        </List>
      ) : null}
      <Btn title="Back to today" onPress={back} />
    </>
  );
}

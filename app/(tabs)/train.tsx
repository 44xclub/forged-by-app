import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Icon } from '../../src/components/Icon';
import { Bar, Btn, Card, Label, Mute, Row, Screen, Seg, T, s as us } from '../../src/components/ui';
import { EXERCISES, PROGRAMMES, SESSIONS, WEEK_PLAN } from '../../src/data/seed';
import { startWorkout, useStore } from '../../src/store';
import { C, a } from '../../src/theme';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function Train() {
  const { s, set } = useStore();
  const [tab, setTab] = useState<'plan' | 'programmes'>('plan');
  const dow = (new Date().getDay() + 6) % 7;
  const [day, setDay] = useState(dow);
  const sid = WEEK_PLAN[day];
  const ses = sid ? SESSIONS[sid] : null;
  const start = (id: string) => {
    if (s.active) { router.push('/workout'); return; }
    set((x) => startWorkout(x, id)); router.push('/workout');
  };

  return (
    <Screen title="Train">
      <Seg value={tab} onChange={setTab} options={[['plan', 'This week'], ['programmes', 'Programmes']]} />
      {tab === 'plan' ? (
        <>
          <Card>
            <Row style={{ justifyContent: 'space-between' }}>
              <View><Mute size={12} style={{ color: C.acc }}>Your programme</Mute><T size={17} w="semi">Forged Strength</T></View>
              <View style={{ width: 96, gap: 6, alignItems: 'flex-end' }}><Mute size={12}>Week 6 of 12</Mute><View style={{ width: 96 }}><Bar pct={50} /></View></View>
            </Row>
          </Card>
          <Row style={{ gap: 4 }}>
            {DAYS.map((d, i) => (
              <Pressable key={d} onPress={() => setDay(i)} style={{ flex: 1, alignItems: 'center', paddingVertical: 8, borderRadius: 12, borderWidth: day === i ? 2 : 1, borderColor: day === i ? '#fff' : C.line, backgroundColor: C.card }}>
                <T size={11} color={C.mute}>{d}</T>
                <T size={13} w="semi" color={WEEK_PLAN[i] ? C.ink : C.dim}>{WEEK_PLAN[i] ? (i < dow ? '✓' : '•') : '–'}</T>
              </Pressable>
            ))}
          </Row>
          {ses ? (
            <Card>
              <Mute size={12}>{DAYS[day]} · {ses.mins} min</Mute>
              <T size={22} w="med" style={{ marginBottom: 6 }}>{ses.name}</T>
              {ses.items.map((it) => (
                <Pressable key={it.ex} onPress={() => router.push({ pathname: '/exercise/[id]', params: { id: it.ex } })} style={us.li}>
                  <T style={{ flex: 1 }}>{EXERCISES[it.ex].name}</T><Mute>{it.sets} × {it.reps}</Mute><Icon name="chev" size={14} color={C.dim} />
                </Pressable>
              ))}
              <Btn kind="solid" title={s.active ? 'Back to workout' : 'Start workout'} style={{ marginTop: 12 }} onPress={() => start(ses.id)} />
            </Card>
          ) : <Card><T w="semi" size={16}>Rest day</T><Mute>Nothing planned for {DAYS[day]}.</Mute></Card>}
        </>
      ) : (
        PROGRAMMES.map((p) => (
          <Card key={p.id} style={{ padding: 0, overflow: 'hidden' }}>
            <View style={{ height: 110, backgroundColor: a(0.12), padding: 14, justifyContent: 'flex-end' }}>
              <Label>{p.type} · {p.level}</Label>
              <T size={20} w="semi">{p.name}</T>
            </View>
            <View style={{ padding: 14, gap: 10 }}>
              <Mute>{p.weeks} weeks · {p.days} days a week</Mute>
              <T size={14} color={C.mute}>{p.desc}</T>
              <Btn small title={p.id === 'fs' ? 'Current programme' : 'Preview first session'} disabled={p.id === 'fs'} onPress={() => start(p.sessions[0])} />
            </View>
          </Card>
        ))
      )}
    </Screen>
  );
}

import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Icon } from '../../src/components/Icon';
import { Bar, Btn, Card, Flag, H2, Li, List, Mute, Row, Screen, Seg, T, tap } from '../../src/components/ui';
import { LearnBody } from '../../src/components/Learn';
import { EXERCISES, PROGRAMMES, SESSIONS, WEEK_PLAN } from '../../src/data/seed';
import { dayKey, startFree, startWorkout, useStore } from '../../src/store';
import { C } from '../../src/theme';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function Train() {
  const { s, set } = useStore();
  const [tab, setTab] = useState<'workouts' | 'learn'>('workouts');
  const now = new Date(), dow = (now.getDay() + 6) % 7;
  const [day, setDay] = useState(dow);
  const mon = new Date(now.getFullYear(), now.getMonth(), now.getDate() - dow);
  const dateOf = (i: number) => dayKey(new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i));
  const doneOn = (i: number) => s.history.some((h) => h.date === dateOf(i));
  const sid = WEEK_PLAN[day], ses = sid ? SESSIONS[sid] : null;
  const start = (id: string) => { if (!s.active) set((x) => startWorkout(x, id)); router.push('/workout'); };
  const free = () => { if (!s.active) set(startFree); router.push('/workout'); };

  return (
    <Screen title="Train" right={<Btn small title="Exercises" onPress={() => router.push('/exercises')} />}>
      <Seg value={tab} onChange={setTab} options={[['workouts', 'Workouts'], ['learn', 'Learn']]} />
      {tab === 'learn' ? <LearnBody /> : (
        <>
          <Card>
            <Row style={{ justifyContent: 'space-between' }}>
              <View><T size={12} color={C.soft}>Your programme</T><T size={16} w="semi">Forged Strength</T></View>
              <View style={{ alignItems: 'flex-end' }}><Mute size={12}>Week 6 of 12</Mute><View style={{ width: 90, marginTop: 6 }}><Bar pct={50} /></View></View>
            </Row>
          </Card>
          <Row style={{ gap: 5 }}>
            {DAYS.map((d, i) => {
              const on = day === i, dn = doneOn(i);
              return (
                <Pressable key={d} onPress={() => { tap(); setDay(i); }} accessibilityState={{ selected: on }}
                  style={{ flex: 1, alignItems: 'center', paddingVertical: 6, borderRadius: 12, borderWidth: on ? 2 : 1, borderColor: on ? '#fff' : dn ? C.acc : C.line, backgroundColor: dn ? C.acc : C.card }}>
                  <T size={11} color={dn ? '#04140d' : C.mute}>{d}</T>
                  <T size={15} w="semi" color={dn ? '#04140d' : WEEK_PLAN[i] ? C.ink : C.dim}>{WEEK_PLAN[i] ? (dn ? '✓' : '•') : '–'}</T>
                </Pressable>
              );
            })}
          </Row>
          {ses ? (
            <Card>
              <Row style={{ justifyContent: 'space-between' }}>
                <View><Mute size={12}>{DAYS[day]} · {ses.mins} min</Mute><T size={19} w="med">{ses.name}</T></View>
                {doneOn(day) ? <Flag ok>Done</Flag> : null}
              </Row>
              <View style={{ marginTop: 6 }}>
                {ses.items.map((it, i) => (
                  <Pressable key={it.ex} onPress={() => router.push({ pathname: '/exercise/[id]', params: { id: it.ex } })}
                    style={{ flexDirection: 'row', alignItems: 'center', minHeight: 46, gap: 8, borderTopWidth: i ? 1 : 0, borderTopColor: 'rgba(255,255,255,0.08)' }}>
                    <T size={14} style={{ flex: 1 }}>{EXERCISES[it.ex].name}</T><Mute>{it.sets} × {it.reps}</Mute><Icon name="chev" size={14} color={C.dim} />
                  </Pressable>
                ))}
              </View>
              <Btn kind="primary" title={s.active ? 'Resume workout' : `Start ${ses.name}`} style={{ marginTop: 10 }} onPress={() => start(ses.id)} />
            </Card>
          ) : <Card><T size={14} w="semi">Rest day</T><Mute>Walk, stretch, sleep. Recovery is part of the programme.</Mute></Card>}
          <Btn icon="plus" title="Log an off-plan session" onPress={free} />
          <Card onPress={() => router.push('/programmes')} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12 }}>
            <Icon name="grid" size={20} />
            <View style={{ flex: 1 }}><T size={14} w="semi">Browse programmes</T><Mute size={12}>{PROGRAMMES.length} programmes · strength, hybrid, home and more</Mute></View>
            <Icon name="chev" size={14} color={C.dim} />
          </Card>
          <H2>Recent</H2>
          <List>
            {s.history.slice(0, 8).map((h, i) => (
              <Li key={i} title={h.name} sub={`${new Date(h.date).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })} · ${h.mins} min · ${h.sets} sets`} right={`${Math.round(h.volume).toLocaleString('en-GB')} kg`} />
            ))}
          </List>
        </>
      )}
    </Screen>
  );
}

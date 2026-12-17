import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, Platform, Pressable, ScrollView, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '../src/components/Icon';
import { Btn, Card, IconBtn, Li, List, Mute, Row, Screen, Sheet, T, tap } from '../src/components/ui';
import { EXERCISES } from '../src/data/seed';
import { addExercise, finishWorkout, useStore } from '../src/store';
import { C, a } from '../src/theme';

const mmss = (n: number) => `${Math.floor(n / 60)}:${String(Math.max(0, n) % 60).padStart(2, '0')}`;

export default function Workout() {
  const { s, set } = useStore();
  const ins = useSafeAreaInsets();
  const w = s.active;
  const [open, setOpen] = useState(0);
  const [edit, setEdit] = useState(false);
  const [form, setForm] = useState<string | null>(null);
  const [rest, setRest] = useState<{ end: number; total: number } | null>(null);
  const [now, setNow] = useState(Date.now());
  const [picker, setPicker] = useState(false);

  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  useEffect(() => {
    if (rest && now >= rest.end) {
      setRest(null);
      if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    }
  }, [now, rest]);

  if (!w) return <Screen title="Workout" back={() => router.back()}><Mute>No workout running.</Mute></Screen>;

  const upd = (ei: number, si: number, patch: Partial<{ kg: string; reps: string; done: boolean }>) =>
    set((x) => ({ ...x, active: x.active && { ...x.active, ex: x.active.ex.map((e, i) => i !== ei ? e : { ...e, sets: e.sets.map((st, j) => j !== si ? st : { ...st, ...patch }) }) } }));
  const addSet = (ei: number) => set((x) => ({ ...x, active: x.active && { ...x.active, ex: x.active.ex.map((e, i) => {
    if (i !== ei) return e; const last = e.sets[e.sets.length - 1] || { kg: '', reps: '', done: false };
    return { ...e, sets: [...e.sets, { kg: last.kg, reps: last.reps, done: false }] };
  }) } }));
  const delSet = (ei: number, si: number) => set((x) => ({ ...x, active: x.active && { ...x.active, ex: x.active.ex.map((e, i) => i !== ei ? e : { ...e, sets: e.sets.filter((_, j) => j !== si) }) } }));

  const total = w.ex.reduce((n, e) => n + e.sets.length, 0), doneN = w.ex.reduce((n, e) => n + e.sets.filter((x) => x.done).length, 0);
  const elapsed = Math.floor((now - w.startedAt) / 1000);

  const finish = () => {
    const go = () => { set(finishWorkout); router.replace('/train'); };
    if (doneN < total && Platform.OS !== 'web') Alert.alert('Finish workout?', `${total - doneN} sets not ticked. They won't be saved.`, [{ text: 'Keep going', style: 'cancel' }, { text: 'Finish', onPress: go }]);
    else go();
  };
  const discard = () => {
    const go = () => { set((x) => ({ ...x, active: null })); router.back(); };
    if (Platform.OS === 'web') go(); else Alert.alert('Discard workout?', 'Nothing from this session will be saved.', [{ text: 'Cancel', style: 'cancel' }, { text: 'Discard', style: 'destructive', onPress: go }]);
  };

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <Screen title={w.name} sub={`${mmss(elapsed)} · ${doneN}/${total} sets`} back={() => router.back()} right={<IconBtn icon="x" label="Discard workout" onPress={discard} />}>
        <Row style={{ justifyContent: 'flex-end', marginTop: -4 }}>
          <Pressable onPress={() => { tap(); setEdit(!edit); }}><T size={13} w="semi" color={edit ? C.acc : C.mute}>{edit ? 'Done' : 'Edit sets'}</T></Pressable>
        </Row>
        {w.ex.map((e, ei) => {
          const E = EXERCISES[e.id], isOpen = open === ei, d = e.sets.filter((x) => x.done).length, all = d === e.sets.length && e.sets.length > 0;
          return (
            <Card key={ei} style={{ padding: 0, overflow: 'hidden', borderColor: all ? a(0.45) : C.line }}>
              <Row style={{ padding: 14, gap: 10 }}>
                <Pressable style={{ flex: 1 }} onPress={() => { tap(); setOpen(isOpen ? -1 : ei); }}>
                  <T w="semi" size={15}>{E.name}</T>
                  <Mute size={12}>{d}/{e.sets.length} sets · rest {Math.round(e.rest / 60 * 10) / 10} min</Mute>
                </Pressable>
                <Pressable onPress={() => { tap(); setForm(form === e.id ? null : e.id); }} style={{ flexDirection: 'row', alignItems: 'center', gap: 4, height: 30, paddingHorizontal: 10, borderRadius: 999, borderWidth: 1, borderColor: C.line }}>
                  <Icon name="play" size={11} /><T size={12} w="semi">Form</T>
                </Pressable>
                {all ? <Icon name="check" size={18} color={C.acc} stroke={2.4} /> : <Icon name={isOpen ? 'down' : 'chev'} size={16} color={C.dim} />}
              </Row>
              {form === e.id ? (
                <View style={{ marginHorizontal: 14, marginBottom: 12, padding: 12, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.04)', gap: 6 }}>
                  <Mute size={12}>{E.muscle}</Mute>
                  {E.cues.map((c) => <Row key={c} style={{ gap: 8 }}><Icon name="check" size={13} color={C.acc} /><T size={14}>{c}</T></Row>)}
                </View>
              ) : null}
              {isOpen ? (
                <View style={{ paddingHorizontal: 14, paddingBottom: 12 }}>
                  <Row style={{ paddingBottom: 6 }}>
                    <Mute size={11} style={{ width: 40 }}>SET</Mute><Mute size={11} style={{ flex: 1 }}>KG</Mute><Mute size={11} style={{ flex: 1 }}>REPS</Mute><View style={{ width: 40 }} />
                  </Row>
                  {e.sets.map((st, si) => (
                    <Row key={si} style={{ height: 52, gap: 8, marginTop: 4, paddingHorizontal: 6, borderRadius: 12, borderWidth: 1,
                      borderColor: st.done ? a(0.5) : 'transparent', backgroundColor: st.done ? a(0.14) : 'transparent' }}>
                      <View style={{ width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center', backgroundColor: st.done ? C.acc : 'rgba(255,255,255,0.06)' }}>
                        <T w="semi" size={13} color={st.done ? '#04140d' : C.mute}>{si + 1}</T>
                      </View>
                      <TextInput value={st.kg} placeholder="kg" placeholderTextColor={C.dim} onChangeText={(v) => upd(ei, si, { kg: v.replace(/[^0-9.]/g, '') })} keyboardType="decimal-pad" style={[inp, st.done && inpDone]} accessibilityLabel={`Set ${si + 1} weight`} selectTextOnFocus />
                      <TextInput value={st.reps} placeholder="reps" placeholderTextColor={C.dim} onChangeText={(v) => upd(ei, si, { reps: v.replace(/[^0-9]/g, '') })} keyboardType="number-pad" style={[inp, st.done && inpDone]} accessibilityLabel={`Set ${si + 1} reps`} selectTextOnFocus />
                      {edit ? (
                        <Pressable onPress={() => { tap(); delSet(ei, si); }} accessibilityLabel={`Delete set ${si + 1}`} style={tick(false, true)}><Icon name="trash" size={16} color={C.bad} /></Pressable>
                      ) : (
                        <Pressable accessibilityLabel={`Mark set ${si + 1} done`} accessibilityState={{ checked: st.done }} onPress={() => {
                          tap(); upd(ei, si, { done: !st.done });
                          if (!st.done) setRest({ end: Date.now() + e.rest * 1000, total: e.rest });
                        }} style={tick(st.done)}><Icon name="check" size={16} color={st.done ? '#04140d' : C.dim} stroke={2.4} /></Pressable>
                      )}
                    </Row>
                  ))}
                  <Row style={{ justifyContent: 'center', paddingTop: 8 }}>
                    <IconBtn icon="plus" label="Add set" size={36} onPress={() => addSet(ei)} />
                  </Row>
                </View>
              ) : null}
            </Card>
          );
        })}
        {!w.ex.length ? <Card><T w="semi">Add your first exercise</T><Mute>Pick what you did and log the sets.</Mute></Card> : null}
        <Btn icon="plus" title="Add exercise" onPress={() => setPicker(true)} />
        <Btn kind="primary" title="Finish workout" onPress={finish} style={{ marginTop: 6 }} disabled={!w.ex.length} />
      </Screen>
      <Sheet open={picker} onClose={() => setPicker(false)}>
        <T size={18} w="semi" style={{ marginBottom: 8 }}>Add exercise</T>
        <ScrollView style={{ maxHeight: 440 }}><List>
          {Object.entries(EXERCISES).map(([id, E]) => <Li key={id} title={E.name} sub={E.muscle} onPress={() => { set((x) => addExercise(x, id)); setOpen(w.ex.length); setPicker(false); }} />)}
        </List></ScrollView>
      </Sheet>
      {rest ? (
        <View style={{ position: 'absolute', left: 16, right: 16, bottom: ins.bottom + 16, padding: 14, borderRadius: 20, backgroundColor: 'rgba(16,18,17,0.96)', borderWidth: 1, borderColor: a(0.4) }}>
          <Row style={{ gap: 12 }}>
            <Icon name="clock" size={20} color={C.acc} />
            <View style={{ flex: 1 }}><Mute size={12}>Rest</Mute><T size={22} w="light">{mmss(Math.ceil((rest.end - now) / 1000))}</T></View>
            <Btn small title="−15s" onPress={() => setRest({ ...rest, end: rest.end - 15000 })} />
            <Btn small title="+15s" onPress={() => setRest({ ...rest, end: rest.end + 15000 })} />
            <Btn small title="Skip" onPress={() => setRest(null)} />
          </Row>
          <View style={{ height: 3, marginTop: 10, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.1)' }}>
            <View style={{ height: 3, borderRadius: 2, backgroundColor: C.acc, width: `${Math.max(0, Math.min(100, ((rest.end - now) / 1000 / rest.total) * 100))}%` }} />
          </View>
        </View>
      ) : null}
    </View>
  );
}

const inp = { flex: 1, height: 38, borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.06)', color: C.ink, fontFamily: 'Manrope_500Medium', fontSize: 16, paddingHorizontal: 10 } as const;
const inpDone = { backgroundColor: 'rgba(4,20,13,0.35)', color: C.acc } as const;
const tick = (on: boolean, del = false) => ({ width: 40, height: 38, borderRadius: 10, alignItems: 'center' as const, justifyContent: 'center' as const, backgroundColor: on ? C.acc : 'rgba(255,255,255,0.06)', borderWidth: del ? 1 : 0, borderColor: 'rgba(255,107,139,0.4)' });

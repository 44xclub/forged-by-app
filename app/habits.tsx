import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import { Platform, Pressable, ScrollView, TextInput, View } from 'react-native';
import { Icon } from '../src/components/Icon';
import { Bar, Btn, Mute, Row, T, tap } from '../src/components/ui';
import { dayKey, habitsDone, useStore } from '../src/store';
import { C, a } from '../src/theme';

export default function Habits() {
  const { s, set } = useStore();
  const [edit, setEdit] = useState(false);
  const [draft, setDraft] = useState('');
  const d = dayKey(), done = habitsDone(s), n = s.habitList.length, complete = n > 0 && done === n;

  const toggle = (id: string) => {
    tap();
    set((x) => {
      const was = habitsDone(x) === x.habitList.length;
      const day = { ...(x.habits[d] || {}), [id]: !x.habits[d]?.[id] };
      const next = { ...x, habits: { ...x.habits, [d]: day } };
      const now = habitsDone(next) === next.habitList.length;
      if (!was && now) {
        if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
        return { ...next, streak: next.streak + 1 };
      }
      if (was && !now) return { ...next, streak: Math.max(0, next.streak - 1) };
      return next;
    });
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: C.sheet }} contentContainerStyle={{ padding: 18, paddingTop: 22, gap: 8 }}>
      <Row style={{ justifyContent: 'space-between', marginBottom: 6 }}>
        <View><T size={18} w="semi">Today's habits</T><Mute>{done} of {n} done · streak {s.streak}</Mute></View>
        <Btn small title={edit ? 'Done' : 'Edit'} onPress={() => setEdit(!edit)} />
      </Row>
      {s.habitList.map((h) => {
        const on = !!s.habits[d]?.[h.id];
        return (
          <Pressable key={h.id} disabled={edit} onPress={() => toggle(h.id)} accessibilityRole="checkbox" accessibilityState={{ checked: on }} accessibilityLabel={h.label}
            style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', minHeight: 56, gap: 12, paddingHorizontal: 12, borderRadius: 16, borderWidth: 1,
              borderColor: on && !edit ? a(0.45) : C.line, backgroundColor: pressed ? 'rgba(255,255,255,0.1)' : on && !edit ? a(0.12) : C.card })}>
            {edit ? (
              <Pressable accessibilityLabel={`Remove ${h.label}`} onPress={() => set((x) => ({ ...x, habitList: x.habitList.filter((y) => y.id !== h.id) }))} hitSlop={8} style={{ width: 30, height: 30, borderRadius: 9, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,107,139,0.12)' }}>
                <Icon name="trash" size={15} color={C.bad} />
              </Pressable>
            ) : (
              <View style={{ width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? C.acc : 'transparent', borderWidth: on ? 0 : 1.5, borderColor: 'rgba(255,255,255,0.3)' }}>
                {on ? <Icon name="check" size={15} color="#04140d" stroke={2.6} /> : null}
              </View>
            )}
            <T style={{ flex: 1 }} color={on && !edit ? C.ink : C.ink} w={on && !edit ? 'semi' : 'reg'}>{h.label}</T>
          </Pressable>
        );
      })}
      {edit ? (
        <Row style={{ gap: 8, marginTop: 8 }}>
          <TextInput value={draft} onChangeText={setDraft} placeholder="New habit" placeholderTextColor={C.dim} style={{ flex: 1, height: 44, borderRadius: 12, paddingHorizontal: 12, backgroundColor: C.card, color: C.ink, fontFamily: 'Manrope_500Medium' }} />
          <Btn small title="Add" disabled={!draft.trim()} onPress={() => { const label = draft.trim(); set((x) => ({ ...x, habitList: [...x.habitList, { id: `h${Date.now()}`, label }] })); setDraft(''); }} />
        </Row>
      ) : complete ? (
        <Row style={{ gap: 10, marginTop: 12, padding: 14, borderRadius: 16, backgroundColor: a(0.12), borderWidth: 1, borderColor: a(0.45) }}>
          <View style={{ width: 28, height: 28, borderRadius: 8, backgroundColor: C.acc, alignItems: 'center', justifyContent: 'center' }}><Icon name="check" size={15} color="#04140d" stroke={2.6} /></View>
          <View><T w="semi">Every habit done today</T><Mute size={12}>{s.streak} day streak. Keep the chain going.</Mute></View>
        </Row>
      ) : <View style={{ marginTop: 12 }}><Bar pct={(done / Math.max(1, n)) * 100} /></View>}
    </ScrollView>
  );
}

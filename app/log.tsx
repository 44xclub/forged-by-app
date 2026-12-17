import { router } from 'expo-router';
import { Pressable, View } from 'react-native';
import { Icon } from '../src/components/Icon';
import { T, tap } from '../src/components/ui';
import { WEEK_PLAN } from '../src/data/seed';
import { startFree, startWorkout, useStore } from '../src/store';
import { C } from '../src/theme';

export default function Log() {
  const { s, set } = useStore();
  const sid = WEEK_PLAN[(new Date().getDay() + 6) % 7];
  const items: [string, string, () => void][] = [
    ['train', s.active ? 'Back to workout' : sid ? "Today's workout" : 'Start a workout', () => { if (!s.active) set((x) => startWorkout(x, sid || 'ub')); router.replace('/workout'); }],
    ['plus', 'Off-plan session', () => { if (!s.active) set(startFree); router.replace('/workout'); }],
    ['food', 'Food', () => router.replace('/food-add')],
    ['check', 'Habits', () => router.replace('/habits')],

  ];
  return (
    <View style={{ flex: 1, backgroundColor: C.sheet, padding: 18, gap: 12 }}>
      <T size={18} w="semi">Log</T>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        {items.map(([i, l, go]) => (
          <Pressable key={l} onPress={() => { tap(); go(); }} style={({ pressed }) => ({ width: '48%', padding: 16, gap: 10, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.06)', borderWidth: 1, borderColor: C.line, transform: [{ scale: pressed ? 0.97 : 1 }] })}>
            <Icon name={i} size={22} color={C.acc} /><T w="semi">{l}</T>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

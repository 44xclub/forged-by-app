import { BlurView } from 'expo-blur';
import { Tabs, router } from 'expo-router';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '../../src/components/Icon';
import { T, tap } from '../../src/components/ui';
import { C } from '../../src/theme';

const TABS: Record<string, [string, string]> = { index: ['Today', 'home'], train: ['Train', 'train'], community: ['Community', 'users'], you: ['You', 'user'] };

export default function TabsLayout() {
  const ins = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: C.bg } }}
      tabBar={({ state, navigateToTab }) => (
        <View style={[st.wrap, { bottom: Math.max(ins.bottom, 12) }]}>
          {Platform.OS === 'ios' ? <BlurView intensity={40} tint="dark" style={StyleSheet.absoluteFill} /> : null}
          {state.routes.map((r, i) => {
            if (r.name === 'plus') return (
              <Pressable key={r.key} accessibilityLabel="Log" onPress={() => { tap(); router.push('/log'); }} style={st.plus}>
                <Icon name="plus" size={22} color="#04140d" stroke={2.2} />
              </Pressable>
            );
            const [label, icon] = TABS[r.name] || [r.name, 'dot'];
            const on = state.index === i;
            return (
              <Pressable key={r.key} accessibilityRole="tab" accessibilityState={{ selected: on }} onPress={() => { tap(); navigateToTab(r.key); }} style={st.tab}>
                <Icon name={icon} size={21} color={on ? C.acc : C.dim} />
                <T size={10} w="med" color={on ? C.acc : C.dim}>{label}</T>
              </Pressable>
            );
          })}
        </View>
      )}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="train" />
      <Tabs.Screen name="plus" />
      <Tabs.Screen name="community" />
      <Tabs.Screen name="you" />
    </Tabs>
  );
}

const st = StyleSheet.create({
  wrap: { position: 'absolute', left: 14, right: 14, height: 64, borderRadius: 32, overflow: 'hidden', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', backgroundColor: 'rgba(14,16,15,0.72)', borderWidth: 1, borderColor: C.line },
  tab: { alignItems: 'center', justifyContent: 'center', gap: 3, minWidth: 56, height: 56 },
  plus: { width: 48, height: 48, borderRadius: 24, backgroundColor: C.acc, alignItems: 'center', justifyContent: 'center' },
});

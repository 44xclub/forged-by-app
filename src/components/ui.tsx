import * as Haptics from 'expo-haptics';
import React from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextProps, View, ViewProps, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C, F, R, a } from '../theme';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import { Icon } from './Icon';

export const tap = () => { if (Platform.OS !== 'web') Haptics.selectionAsync().catch(() => {}); };

export function T({ style, w = 'reg', size = 15, color = C.ink, ...p }: TextProps & { w?: keyof typeof F; size?: number; color?: string }) {
  return <Text {...p} style={[{ fontFamily: F[w], fontSize: size, color, letterSpacing: -0.1 }, style]} />;
}
export const Mute = (p: TextProps & { size?: number }) => <T color={C.mute} size={13} {...p} />;
export const Label = ({ children }: { children: React.ReactNode }) => <T size={11} color={C.dim} w="semi" style={{ letterSpacing: 1 }}>{String(children).toUpperCase()}</T>;

export function Card({ style, children, onPress, ...p }: ViewProps & { onPress?: () => void }) {
  const inner = <View {...p} style={[s.card, style]}>{children}</View>;
  if (!onPress) return inner;
  return <Pressable onPress={() => { tap(); onPress(); }} style={({ pressed }) => ({ transform: [{ scale: pressed ? 0.98 : 1 }] })}>{inner}</Pressable>;
}

export function Btn({ title, onPress, kind = 'glass', small, icon, style, disabled }: { title: string; onPress: () => void; kind?: 'glass' | 'primary' | 'solid'; small?: boolean; icon?: string; style?: ViewStyle; disabled?: boolean }) {
  const k = kind === 'primary' ? s.primary : kind === 'solid' ? s.solid : s.glass;
  return (
    <Pressable disabled={disabled} accessibilityRole="button" onPress={() => { tap(); onPress(); }}
      style={({ pressed }) => [s.btn, small && s.btnSm, k, { opacity: disabled ? 0.4 : 1, transform: [{ scale: pressed ? 0.97 : 1 }] }, style]}>
      {icon ? <Icon name={icon} size={small ? 14 : 16} color={kind === 'solid' ? '#04140d' : '#fff'} /> : null}
      <T w="semi" size={small ? 13 : 14} color={kind === 'solid' ? '#04140d' : '#fff'}>{title}</T>
    </Pressable>
  );
}

export function Seg<K extends string>({ value, options, onChange }: { value: K; options: [K, string][]; onChange: (k: K) => void }) {
  return (
    <View style={s.seg}>
      {options.map(([k, l]) => (
        <Pressable key={k} onPress={() => { tap(); onChange(k); }} style={[s.segBtn, value === k && s.segOn]} accessibilityRole="tab" accessibilityState={{ selected: value === k }}>
          <T size={13} w={value === k ? 'semi' : 'med'} color={value === k ? '#fff' : C.mute}>{l}</T>
        </Pressable>
      ))}
    </View>
  );
}

export function Bar({ pct, color = C.acc, h = 4 }: { pct: number; color?: string; h?: number }) {
  return <View style={{ height: h, borderRadius: h, backgroundColor: 'rgba(255,255,255,0.1)', overflow: 'hidden' }}><View style={{ width: `${Math.max(0, Math.min(100, pct))}%`, height: '100%', backgroundColor: color, borderRadius: h }} /></View>;
}

export function Screen({ children, title, sub, back, right, scroll = true }: { children: React.ReactNode; title?: string; sub?: string; back?: () => void; right?: React.ReactNode; scroll?: boolean }) {
  const ins = useSafeAreaInsets();
  const head = title !== undefined && (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14, minHeight: 44 }}>
      {back ? <Pressable onPress={back} style={s.ib} accessibilityLabel="Back"><Icon name="back" size={18} /></Pressable> : null}
      <View style={{ flex: 1, alignItems: back ? 'center' : 'flex-start' }}>
        <T size={back ? 17 : 26} w={back ? 'semi' : 'med'} style={{ letterSpacing: -0.5 }}>{title}</T>
        {sub ? <Mute size={12}>{sub}</Mute> : null}
      </View>
      {back ? <View style={{ width: 44, alignItems: 'flex-end' }}>{right}</View> : right}
    </View>
  );
  const body = <>{head}{children}</>;
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 520 }}>
        <Svg width="100%" height="100%">
          <Defs><RadialGradient id="g" cx="15%" cy="0%" rx="90%" ry="70%"><Stop offset="0" stopColor={C.acc} stopOpacity={0.16} /><Stop offset="1" stopColor={C.acc} stopOpacity={0} /></RadialGradient></Defs>
          <Rect x="0" y="0" width="100%" height="100%" fill="url(#g)" />
        </Svg>
      </View>
      {scroll ? (
        <ScrollView contentContainerStyle={{ paddingTop: ins.top + 10, paddingHorizontal: 16, paddingBottom: 130, gap: 12 }} keyboardShouldPersistTaps="handled">{body}</ScrollView>
      ) : <View style={{ flex: 1, paddingTop: ins.top + 10, paddingHorizontal: 16, gap: 12 }}>{body}</View>}
    </View>
  );
}

export const Row = ({ style, ...p }: ViewProps) => <View {...p} style={[{ flexDirection: 'row', alignItems: 'center' }, style]} />;

export function IconBtn({ icon, onPress, label, size = 40 }: { icon: string; onPress: () => void; label: string; size?: number }) {
  return <Pressable onPress={() => { tap(); onPress(); }} accessibilityLabel={label} style={[s.ib, { width: size, height: size }]}><Icon name={icon} size={16} /></Pressable>;
}

export function Avatar({ name, size = 36 }: { name: string; size?: number }) {
  return <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: '#1d2a26', alignItems: 'center', justifyContent: 'center' }}><T w="semi" size={size * 0.38}>{name[0]}</T></View>;
}

export const s = StyleSheet.create({
  card: { backgroundColor: C.card, borderColor: C.line, borderWidth: 1, borderRadius: R.card, padding: 14 },
  btn: { height: 46, borderRadius: R.btn, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, borderWidth: 1 },
  btnSm: { height: 36, borderRadius: 12, paddingHorizontal: 12 },
  glass: { backgroundColor: C.card, borderColor: C.line },
  primary: { backgroundColor: a(0.2), borderColor: a(0.45) },
  solid: { backgroundColor: C.acc, borderColor: C.acc },
  seg: { flexDirection: 'row', padding: 4, borderRadius: 22, backgroundColor: C.card, borderWidth: 1, borderColor: C.line, gap: 4 },
  segBtn: { flex: 1, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  segOn: { backgroundColor: a(0.16) },
  ib: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: C.card, borderWidth: 1, borderColor: C.line },
  glow: { position: 'absolute', width: 460, height: 460, borderRadius: 230, left: -160, top: -220, backgroundColor: a(0.08) },
  li: { flexDirection: 'row', alignItems: 'center', minHeight: 48, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.07)', gap: 10 },
});

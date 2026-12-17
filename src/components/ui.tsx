import * as Haptics from 'expo-haptics';
import { BlurView } from 'expo-blur';
import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Image, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, TextProps, View, ViewProps, ViewStyle } from 'react-native';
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

export const LOGO = require('../../assets/images/logo.png');
export const Logo = ({ size = 34 }: { size?: number }) => <Image source={LOGO} style={{ width: size, height: size, opacity: 0.95 }} resizeMode="contain" accessibilityLabel="Forged By" />;

/** Frosted glass surface: real blur on iOS, the same translucent fill and hairline edge everywhere. */
export function Glass({ style, children, ...p }: ViewProps) {
  return (
    <View {...p} style={[s.glassBox, style]}>
      {Platform.OS === 'ios' ? <BlurView intensity={24} tint="dark" style={StyleSheet.absoluteFill} /> : null}
      <View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: C.card }]} />
      {children}
    </View>
  );
}

export function Card({ style, children, onPress, ...p }: ViewProps & { onPress?: () => void }) {
  const inner = <Glass {...p} style={[s.card, style]}>{children}</Glass>;
  if (!onPress) return inner;
  return <Pressable onPress={() => { tap(); onPress(); }} style={({ pressed }) => ({ opacity: pressed ? 0.75 : 1 })}>{inner}</Pressable>;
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
        <T size={back ? 17 : 28} w={back ? 'semi' : 'med'} style={{ letterSpacing: back ? -0.2 : -0.6 }}>{title}</T>
        {sub ? <Mute size={12}>{sub}</Mute> : null}
      </View>
      {back ? <View style={{ width: 44, alignItems: 'flex-end' }}>{right}</View> : right}
    </View>
  );
  const body = <>{head}{children}</>;
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <Ambient />
      {scroll ? (
        <ScrollView contentContainerStyle={{ paddingTop: ins.top + 10, paddingHorizontal: 16, paddingBottom: 130, gap: 12 }} keyboardShouldPersistTaps="handled">{body}</ScrollView>
      ) : <View style={{ flex: 1, paddingTop: ins.top + 10, paddingHorizontal: 16, gap: 12 }}>{body}</View>}
    </View>
  );
}

function Drift({ size, x, y, alpha, dur, reverse }: { size: number; x: number; y: number; alpha: number; dur: number; reverse?: boolean }) {
  const v = useRef(new Animated.Value(reverse ? 1 : 0)).current;
  useEffect(() => {
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(v, { toValue: reverse ? 0 : 1, duration: dur, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      Animated.timing(v, { toValue: reverse ? 1 : 0, duration: dur, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
    ]));
    loop.start();
    return () => loop.stop();
  }, [v, dur, reverse]);
  const tx = v.interpolate({ inputRange: [0, 1], outputRange: [0, 40] }), ty = v.interpolate({ inputRange: [0, 1], outputRange: [0, 30] });
  const id = `amb${size}`;
  return (
    <Animated.View pointerEvents="none" style={{ position: 'absolute', left: x, top: y, width: size, height: size, transform: [{ translateX: tx }, { translateY: ty }] }}>
      <Svg width={size} height={size}>
        <Defs><RadialGradient id={id} cx="50%" cy="50%" r="50%"><Stop offset="0" stopColor={C.acc} stopOpacity={alpha} /><Stop offset="0.68" stopColor={C.acc} stopOpacity={0} /></RadialGradient></Defs>
        <Rect x="0" y="0" width={size} height={size} fill={`url(#${id})`} />
      </Svg>
    </Animated.View>
  );
}

/** The two slow-drifting green glows behind every screen. */
export function Ambient() {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Drift size={440} x={-150} y={-150} alpha={0.16} dur={14000} />
      <Drift size={380} x={220} y={360} alpha={0.07} dur={18000} reverse />
    </View>
  );
}

export const H2 = ({ children, right }: { children: React.ReactNode; right?: React.ReactNode }) => (
  <Row style={{ justifyContent: 'space-between', marginTop: 6, paddingHorizontal: 2 }}><T size={17} w="semi" style={{ letterSpacing: -0.2 }}>{children}</T>{right}</Row>
);

export function Flag({ children, ok }: { children: React.ReactNode; ok?: boolean }) {
  return <View style={{ paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10, backgroundColor: ok ? a(0.12) : 'rgba(242,196,109,0.15)' }}><T size={11} w="semi" color={ok ? C.acc : C.warn}>{children}</T></View>;
}

/** A glass group of rows separated by hairlines, like an iOS inset list. */
export function List({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  const kids = React.Children.toArray(children).filter(Boolean);
  return (
    <Glass style={[{ borderRadius: 20, paddingHorizontal: 14 }, style]}>
      {kids.map((k, i) => <View key={i} style={i < kids.length - 1 ? { borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.08)' } : null}>{k}</View>)}
    </Glass>
  );
}

export function Li({ title, sub, right, onPress, left, chev = !!onPress }: { title: React.ReactNode; sub?: React.ReactNode; right?: React.ReactNode; onPress?: () => void; left?: React.ReactNode; chev?: boolean }) {
  const body = (
    <Row style={{ minHeight: 50, gap: 10, paddingVertical: 8 }}>
      {left}
      <View style={{ flex: 1 }}>{typeof title === 'string' ? <T size={14}>{title}</T> : title}{sub ? (typeof sub === 'string' ? <Mute size={12}>{sub}</Mute> : sub) : null}</View>
      {typeof right === 'string' ? <Mute>{right}</Mute> : right}
      {chev ? <Icon name="chev" size={14} color={C.dim} /> : null}
    </Row>
  );
  return onPress ? <Pressable onPress={() => { tap(); onPress(); }} style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}>{body}</Pressable> : body;
}

/** Small glass number tile, three to a row. */
export function Tile({ label, value, unit, sub, onPress, center, children }: { label: string; value: React.ReactNode; unit?: string; sub?: React.ReactNode; onPress?: () => void; center?: boolean; children?: React.ReactNode }) {
  const inner = (
    <Glass style={{ borderRadius: 18, paddingVertical: 10, paddingHorizontal: 12, alignItems: center ? 'center' : 'flex-start', flex: 1 }}>
      <Mute size={11}>{label}</Mute>
      <T size={22} w="light" style={{ letterSpacing: -0.4 }}>{value}{unit ? <T size={11} color={C.mute}>{unit}</T> : null}</T>
      {typeof sub === 'string' ? <Mute size={11}>{sub}</Mute> : sub}
      {children}
    </Glass>
  );
  return onPress ? <Pressable style={({ pressed }) => ({ flex: 1, opacity: pressed ? 0.75 : 1 })} onPress={() => { tap(); onPress(); }}>{inner}</Pressable> : <View style={{ flex: 1 }}>{inner}</View>;
}

/** Bottom sheet over a dimmed backdrop. */
export function Sheet({ open, onClose, children }: { open: boolean; onClose: () => void; children: React.ReactNode }) {
  const ins = useSafeAreaInsets();
  return (
    <Modal visible={open} transparent animationType="slide" onRequestClose={onClose} statusBarTranslucent>
      <Pressable style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.55)' }} onPress={onClose} accessibilityLabel="Close" />
      <View style={{ backgroundColor: C.sheet, borderTopLeftRadius: 28, borderTopRightRadius: 28, borderWidth: 1, borderColor: C.line, paddingHorizontal: 16, paddingTop: 8, paddingBottom: Math.max(ins.bottom, 16) }}>
        <View style={{ alignSelf: 'center', width: 40, height: 5, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.25)', marginBottom: 10 }} />
        {children}
      </View>
    </Modal>
  );
}

export const Row = ({ style, ...p }: ViewProps) => <View {...p} style={[{ flexDirection: 'row', alignItems: 'center' }, style]} />;

export function IconBtn({ icon, onPress, label, size = 40 }: { icon: string; onPress: () => void; label: string; size?: number }) {
  return <Pressable onPress={() => { tap(); onPress(); }} accessibilityLabel={label} style={[s.ib, { width: size, height: size }]}><Icon name={icon} size={16} /></Pressable>;
}

export function Avatar({ name, size = 36, photo, color }: { name: string; size?: number; photo?: string; color?: string }) {
  if (photo) return <Image source={{ uri: photo }} style={{ width: size, height: size, borderRadius: size / 2 }} />;
  return <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: color || '#1f4a40', alignItems: 'center', justifyContent: 'center' }}><T w="semi" size={Math.round(size * 0.36)}>{name[0]}</T></View>;
}

export const s = StyleSheet.create({
  card: { borderRadius: R.card, padding: 14 },
  glassBox: { overflow: 'hidden', borderColor: C.line, borderWidth: 1, borderRadius: R.card },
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

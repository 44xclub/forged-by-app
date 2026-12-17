import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { Icon } from '../src/components/Icon';
import { Btn, Glass, Mute, Row, Screen, T, tap } from '../src/components/ui';
import { PROGRAMMES, Programme } from '../src/data/seed';
import { startWorkout, useStore } from '../src/store';
import { C } from '../src/theme';

const TYPES = ['All', 'Strength', 'Hybrid', 'Muscle', 'Fat loss', 'Home', 'Beginner'];

function PCard({ p, mine }: { p: Programme; mine?: boolean }) {
  const { s, set } = useStore();
  return (
    <Glass style={{ borderRadius: 22, padding: 0 }}>
      <View style={{ height: 120, padding: 14, justifyContent: 'space-between' }}>
        <Svg style={{ position: 'absolute', width: '100%', height: '100%' }}>
          <Defs><LinearGradient id={`p${p.id}`} x1="0" y1="0" x2="1" y2="1"><Stop offset="0" stopColor={p.bg[0]} /><Stop offset="0.7" stopColor={p.bg[1]} /></LinearGradient></Defs>
          <Rect width="100%" height="100%" fill={`url(#p${p.id})`} />
        </Svg>
        <Row style={{ justifyContent: 'space-between' }}>
          <View style={{ paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, backgroundColor: 'rgba(0,0,0,0.35)' }}><T size={11} w="semi">{p.type} · {p.level}</T></View>
          <Icon name={p.icon} size={22} color="rgba(255,255,255,0.7)" />
        </Row>
        <View><T size={20} w="semi">{p.name}</T><Mute size={12}>{p.weeks ? `${p.weeks} weeks` : 'Ongoing'} · {p.days} days a week</Mute></View>
      </View>
      <View style={{ padding: 14, gap: 10 }}>
        <T size={14} color={C.mute} style={{ lineHeight: 20 }}>{p.desc}</T>
        {mine ? <Btn kind="primary" title="Continue · Week 6" onPress={() => router.replace('/train')} />
          : <Btn title="Try a session" onPress={() => { if (!s.active) set((x) => startWorkout(x, p.sessions[0])); router.push('/workout'); }} />}
      </View>
    </Glass>
  );
}

export default function Programmes() {
  const [f, setF] = useState('All');
  const list = PROGRAMMES.filter((p) => f === 'All' || p.type === f || (f === 'Beginner' && p.level === 'Beginner'));
  return (
    <Screen title="Programmes" back={() => router.back()}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {TYPES.map((t) => (
          <Pressable key={t} onPress={() => { tap(); setF(t); }} style={{ height: 34, paddingHorizontal: 14, borderRadius: 17, justifyContent: 'center', borderWidth: 1, borderColor: f === t ? 'rgba(255,255,255,0.35)' : C.line, backgroundColor: f === t ? 'rgba(255,255,255,0.12)' : C.card }}>
            <T size={13} w={f === t ? 'semi' : 'med'} color={f === t ? '#fff' : C.mute}>{t}</T>
          </Pressable>
        ))}
      </ScrollView>
      {f === 'All' ? <><T size={12} color={C.soft}>Continue</T><PCard p={PROGRAMMES[0]} mine /><T size={12} color={C.soft}>All programmes</T></> : null}
      {list.filter((p) => !(f === 'All' && p.id === 'fs')).map((p) => <PCard key={p.id} p={p} mine={p.id === 'fs'} />)}
      {!list.length ? <Mute>No programmes match that filter yet.</Mute> : null}
    </Screen>
  );
}

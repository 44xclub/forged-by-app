import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { LCAT, LESSONS, Lesson } from '../data/body';
import { useStore } from '../store';
import { C } from '../theme';
import { Icon } from './Icon';
import { Glass, H2, Mute, Row, T, tap } from './ui';

export function Pill({ cat }: { cat: Lesson['cat'] }) {
  const c = LCAT[cat];
  return <View style={{ alignSelf: 'flex-start', paddingHorizontal: 7, paddingVertical: 2, borderRadius: 8, backgroundColor: `${c}22` }}><T size={10} w="semi" color={c}>{cat}</T></View>;
}

export function Thumb({ l, big }: { l: Lesson; big?: boolean }) {
  const c = LCAT[l.cat], id = `t${l.id}${big ? 'b' : ''}`;
  return (
    <View style={{ width: big ? '100%' : 96, aspectRatio: big ? 16 / 9 : undefined, height: big ? undefined : 64, borderRadius: big ? 20 : 12, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' }}>
      <Svg style={{ position: 'absolute', width: '100%', height: '100%' }}>
        <Defs><LinearGradient id={id} x1="0" y1="0" x2="1" y2="1"><Stop offset="0" stopColor={c} stopOpacity={0.45} /><Stop offset="1" stopColor="#0b0d0c" stopOpacity={1} /></LinearGradient></Defs>
        <Rect width="100%" height="100%" fill={`url(#${id})`} />
      </Svg>
      <View style={{ width: big ? 56 : 28, height: big ? 56 : 28, borderRadius: 30, backgroundColor: 'rgba(0,0,0,0.45)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.35)', alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={l.vid ? 'play' : 'book'} size={big ? 22 : 12} />
      </View>
      <View style={{ position: 'absolute', right: 6, bottom: 5, paddingHorizontal: 5, borderRadius: 5, backgroundColor: 'rgba(0,0,0,0.6)' }}><T size={10} w="semi">{l.min} min</T></View>
    </View>
  );
}

function Row1({ l, done }: { l: Lesson; done: boolean }) {
  return (
    <Pressable onPress={() => { tap(); router.push({ pathname: '/learn/[id]', params: { id: l.id } }); }} style={({ pressed }) => ({ transform: [{ scale: pressed ? 0.98 : 1 }] })}>
      <Glass style={{ borderRadius: 18, padding: 8, flexDirection: 'row', gap: 12, alignItems: 'center' }}>
        <Thumb l={l} />
        <View style={{ flex: 1, gap: 4 }}>
          <Pill cat={l.cat} />
          <T size={14} w="semi" numberOfLines={2}>{l.t}</T>
          <Mute size={11}>{l.vid ? 'Video' : 'Read'} · {l.min} min{done ? ' · Completed' : ''}</Mute>
        </View>
        {done ? <Icon name="check" size={18} color={C.acc} stroke={2.4} /> : null}
      </Glass>
    </Pressable>
  );
}

export function LearnBody() {
  const { s } = useStore();
  const cats = ['All', ...Object.keys(LCAT)] as const;
  const [f, setF] = useState<string>('All');
  const list = LESSONS.filter((l) => f === 'All' || l.cat === f);
  const todo = list.filter((l) => !s.lessonsDone[l.id]), done = list.filter((l) => s.lessonsDone[l.id]);
  return (
    <>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {cats.map((c) => (
          <Pressable key={c} onPress={() => { tap(); setF(c); }} style={{ height: 34, paddingHorizontal: 14, borderRadius: 17, justifyContent: 'center', borderWidth: 1, borderColor: f === c ? 'rgba(255,255,255,0.35)' : C.line, backgroundColor: f === c ? 'rgba(255,255,255,0.12)' : C.card }}>
            <T size={13} w={f === c ? 'semi' : 'med'} color={f === c ? '#fff' : C.mute}>{c}</T>
          </Pressable>
        ))}
      </ScrollView>
      <Row style={{ justifyContent: 'space-between' }}><Mute size={12}>{LESSONS.filter((l) => s.lessonsDone[l.id]).length} of {LESSONS.length} completed</Mute></Row>
      {todo.map((l) => <Row1 key={l.id} l={l} done={false} />)}
      {!todo.length ? <Mute>All caught up in this topic.</Mute> : null}
      {done.length ? <><H2>Completed</H2>{done.map((l) => <Row1 key={l.id} l={l} done />)}</> : null}
    </>
  );
}

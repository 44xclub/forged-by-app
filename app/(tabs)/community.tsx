import { useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { Icon } from '../../src/components/Icon';
import { Avatar, Btn, Flag, Mute, Row, Screen, Seg, T, tap } from '../../src/components/ui';
import { PeopleBody, personColor } from '../../src/components/People';
import { router } from 'expo-router';
import { useStore } from '../../src/store';
import { C } from '../../src/theme';

export default function Community() {
  const { s, set } = useStore();
  const [seg, setSeg] = useState<'feed' | 'people'>('feed');
  const [tab, setTab] = useState<'all' | 'following'>('all');
  const [composing, setComposing] = useState(false);
  const [text, setText] = useState('');
  const [reply, setReply] = useState<Record<string, string>>({});
  const posts = s.posts.filter((p) => tab === 'all' || p.mine || s.following[p.who]);

  const like = (id: string) => { tap(); set((x) => ({ ...x, posts: x.posts.map((p) => p.id !== id ? p : { ...p, liked: !p.liked, likes: p.likes + (p.liked ? -1 : 1) }) })); };
  const post = () => { const t = text.trim(); if (!t) return; set((x) => ({ ...x, posts: [{ id: `m${Date.now()}`, who: x.name, mine: true, time: 'Just now', text: t, likes: 0, comments: [] }, ...x.posts] })); setText(''); setComposing(false); };
  const comment = (id: string) => { const t = (reply[id] || '').trim(); if (!t) return; set((x) => ({ ...x, posts: x.posts.map((p) => p.id !== id ? p : { ...p, comments: [...p.comments, [x.name, t]] }) })); setReply({ ...reply, [id]: '' }); };

  return (
    <Screen title="Community" right={<Mute size={12}>2,418 members</Mute>}>
      <Seg value={seg} onChange={setSeg} options={[['feed', 'Feed'], ['people', 'People']]} />
      {seg === 'people' ? <PeopleBody /> : <>
      <Row style={{ justifyContent: 'space-between' }}>
        <Row style={{ gap: 18 }}>
          {(['all', 'following'] as const).map((k) => (
            <Pressable key={k} onPress={() => { tap(); setTab(k); }} style={{ paddingVertical: 6, borderBottomWidth: 2, borderBottomColor: tab === k ? C.acc : 'transparent' }}>
              <T w="semi" size={14} color={tab === k ? C.ink : C.dim}>{k === 'all' ? 'For you' : 'Following'}</T>
            </Pressable>
          ))}
        </Row>
        <Btn small icon="plus" title="Post" onPress={() => setComposing(!composing)} />
      </Row>
      {composing ? (
        <View style={{ padding: 12, borderRadius: 16, backgroundColor: C.card, borderWidth: 1, borderColor: C.line, gap: 10 }}>
          <TextInput value={text} onChangeText={setText} autoFocus multiline placeholder="Share a win or a question" placeholderTextColor={C.dim} style={{ minHeight: 70, color: C.ink, fontFamily: 'Manrope_400Regular', fontSize: 15, textAlignVertical: 'top' }} />
          <Row style={{ justifyContent: 'flex-end', gap: 8 }}><Btn small title="Cancel" onPress={() => setComposing(false)} /><Btn small kind="solid" title="Post" disabled={!text.trim()} onPress={post} /></Row>
        </View>
      ) : null}
      {posts.map((p) => (
        <View key={p.id} style={{ flexDirection: 'row', gap: 10, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.07)' }}>
          <Pressable onPress={() => router.push({ pathname: '/profile/[name]', params: { name: p.mine ? 'me' : p.who } })}><Avatar name={p.who} photo={p.mine ? s.photo : undefined} color={personColor(p.who)} /></Pressable>
          <View style={{ flex: 1, gap: 4 }}>
            <Row style={{ gap: 6 }}>
              <Pressable onPress={() => router.push({ pathname: '/profile/[name]', params: { name: p.mine ? 'me' : p.who } })}><T w="semi" size={14}>{p.who}</T></Pressable>
              {p.who === 'Coach Will' ? <Flag ok>Coach</Flag> : null}
              <Mute>· {p.time}</Mute>
            </Row>
            <T size={14} style={{ lineHeight: 21 }}>{p.text}</T>
            {p.pr ? (
              <View style={{ marginTop: 6, padding: 12, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.04)', borderWidth: 1, borderColor: C.line }}>
                <T size={11} color={C.mute} style={{ letterSpacing: 1 }}>PERSONAL BEST · {p.pr[0].toUpperCase()}</T>
                <T size={32} w="light" color={C.acc}>{p.pr[1]}<T size={13} color={C.mute}> {p.pr[2]}</T></T>
              </View>
            ) : null}
            <Row style={{ gap: 18, marginTop: 4 }}>
              <Pressable onPress={() => like(p.id)} accessibilityLabel={`Like, ${p.likes}`} style={{ flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 6 }}>
                <Icon name="heart" size={18} color={p.liked ? C.bad : C.mute} fill={p.liked ? C.bad : undefined} /><Mute>{p.likes}</Mute>
              </Pressable>
              <Row style={{ gap: 6 }}><Icon name="bubble" size={18} color={C.mute} /><Mute>{p.comments.length}</Mute></Row>
            </Row>
            {p.comments.map(([w, t], i) => <T key={i} size={13}><T size={13} w="semi">{w}</T> <T size={13} color={C.mute}>{t}</T></T>)}
            <TextInput value={reply[p.id] || ''} onChangeText={(v) => setReply({ ...reply, [p.id]: v })} onSubmitEditing={() => comment(p.id)} returnKeyType="send" placeholder="Add a comment" placeholderTextColor={C.dim}
              style={{ height: 36, marginTop: 4, color: C.ink, fontFamily: 'Manrope_400Regular', fontSize: 13 }} />
          </View>
        </View>
      ))}
      </>}
    </Screen>
  );
}

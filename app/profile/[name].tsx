import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { Icon } from '../../src/components/Icon';
import { Avatar, Btn, Card, Flag, H2, Li, List, Mute, Row, Screen, T, Tile } from '../../src/components/ui';
import { PEOPLE } from '../../src/data/body';
import { EXERCISES } from '../../src/data/seed';
import { useStore } from '../../src/store';
import { C } from '../../src/theme';

export default function Profile() {
  const { name = 'me' } = useLocalSearchParams<{ name: string }>();
  const { s, set } = useStore();
  const [preview, setPreview] = useState(false);
  const me = name === 'me' || name === s.name, P = PEOPLE[name];
  const best: Record<string, number> = {};
  for (const h of s.history) for (const [id, v] of Object.entries(h.top)) best[id] = Math.max(best[id] || 0, v.kg);
  const myLifts: [string, string][] = ['squat', 'bench', 'rdl'].filter((id) => best[id]).map((id) => [EXERCISES[id].name, `${best[id]} kg`]);
  const V = me
    ? (preview ? (s.priv.vis === 'me' ? { all: true } : { ...s.priv, all: false }) : { all: false, stats: true, prog: true, lifts: true, posts: true })
    : (P?.priv?.all ? { all: true } : { all: false, stats: true, prog: true, lifts: true, posts: true, ...(P?.priv || {}) });
  const display = me ? s.name : name, bio = me ? s.bio : P?.bio;
  const posts = s.posts.filter((p) => (me ? p.mine : p.who === name));
  const lifts = me ? myLifts : P?.lifts || [];
  const prog = me ? 'Forged Strength · W6' : P?.prog;
  const fol = me ? 148 : P?.fol || 0;

  return (
    <Screen title={preview ? 'Preview as others' : ''} back={() => router.back()}>
      <View style={{ alignItems: 'center', gap: 6 }}>
        <Avatar name={display} size={92} photo={me ? s.photo : undefined} color={P?.c} />
        <Row style={{ gap: 8 }}><T size={24} w="med" style={{ letterSpacing: -0.5 }}>{display}</T>{P?.coach ? <Flag ok>Coach</Flag> : null}</Row>
        {!V.all && bio ? <Mute size={14} style={{ textAlign: 'center', maxWidth: 300 }}>{bio}</Mute> : null}
        <Row style={{ gap: 14 }}>
          <Mute><T size={14} w="semi">{fol.toLocaleString('en-GB')}</T> followers</Mute>
          <Mute><T size={14} w="semi">{me ? Object.values(s.following).filter(Boolean).length : Math.round(fol / 3)}</T> following</Mute>
        </Row>
      </View>
      {me ? (preview ? <Btn title="Exit preview" onPress={() => setPreview(false)} /> : (
        <Row style={{ gap: 8 }}>
          <Btn title="Edit profile" style={{ flex: 1 }} onPress={() => router.push('/edit-profile')} />
          <Btn title="View as others" style={{ flex: 1 }} onPress={() => setPreview(true)} />
        </Row>
      )) : (
        <Row style={{ gap: 8 }}>
          <Btn kind={s.following[name] ? 'glass' : 'primary'} title={s.following[name] ? 'Following' : 'Follow'} style={{ flex: 1 }} onPress={() => set((x) => ({ ...x, following: { ...x.following, [name]: !x.following[name] } }))} />
          <Btn title="Message" style={{ flex: 1 }} onPress={() => {}} disabled />
        </Row>
      )}
      {V.all ? (
        <Card style={{ alignItems: 'center', padding: 22 }}>
          <Icon name="lock" size={22} />
          <T size={14} w="semi" style={{ marginTop: 6 }}>This profile is private</T>
          <Mute>{display.split(' ')[0]} keeps their training to themselves.</Mute>
        </Card>
      ) : (
        <>
          {V.stats ? (
            <Row style={{ gap: 8 }}>
              <Tile center label="Workouts" value={me ? s.history.length : P?.wk || 0} />
              <Tile center label="Streak" value={me ? s.streak : P?.st || 0} />
              <Tile center label="Member since" value={<T size={15} style={{ marginTop: 6 }}>{me ? 'Nov 2026' : P?.since}</T>} />
            </Row>
          ) : null}
          {V.prog && prog ? (
            <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Icon name="train" size={20} />
              <View><Mute size={12}>Current programme</Mute><T size={14} w="semi">{prog}</T></View>
            </Card>
          ) : null}
          {V.lifts && lifts.length ? <><H2>Best lifts</H2><List>{lifts.map(([l, v]) => <Li key={l} title={l} right={<T size={16} w="light">{v}</T>} />)}</List></> : null}
          {V.posts ? (
            <>
              <H2>Recent posts</H2>
              {posts.length ? posts.slice(0, 5).map((p) => (
                <Card key={p.id}>
                  <T size={14} style={{ lineHeight: 20 }}>{p.text}</T>
                  {p.pr ? <T size={13} color={C.soft} style={{ marginTop: 4 }}>New PR · {p.pr[0]} {p.pr[1]} {p.pr[2]}</T> : null}
                  <Mute size={12} style={{ marginTop: 6 }}>{p.time} · {p.likes} likes</Mute>
                </Card>
              )) : <Card><Mute>No posts yet.</Mute></Card>}
            </>
          ) : null}
          {!V.stats && !V.prog && !V.lifts && !V.posts ? <Card><Mute style={{ textAlign: 'center' }}>Only the basics are shared on this profile.</Mute></Card> : null}
        </>
      )}
    </Screen>
  );
}

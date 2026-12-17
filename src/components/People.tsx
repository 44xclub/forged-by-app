import { router } from 'expo-router';
import { useState } from 'react';
import { TextInput, View } from 'react-native';
import { PEOPLE } from '../data/body';
import { useStore } from '../store';
import { C } from '../theme';
import { Icon } from './Icon';
import { Avatar, Btn, Flag, Glass, H2, Li, List, Mute, Row, T } from './ui';

export const personColor = (n: string) => PEOPLE[n]?.c || '#1f4a40';

export function PeopleBody() {
  const { s, set } = useStore();
  const [q, setQ] = useState('');
  const all = Object.keys(PEOPLE).filter((n) => n.toLowerCase().includes(q.trim().toLowerCase()));
  const fl = all.filter((n) => s.following[n]), rest = all.filter((n) => !s.following[n]);
  const follow = (n: string) => set((x) => ({ ...x, following: { ...x.following, [n]: !x.following[n] } }));
  const row = (n: string) => {
    const P = PEOPLE[n];
    return (
      <Li key={n} chev={false} onPress={() => router.push({ pathname: '/profile/[name]', params: { name: n } })}
        left={<Avatar name={n} size={40} color={P.c} />}
        title={<Row style={{ gap: 6 }}><T size={14} w="semi">{n}</T>{P.coach ? <Flag ok>Coach</Flag> : null}</Row>}
        sub={P.priv?.all ? 'Private profile' : P.prog || `Member since ${P.since}`}
        right={<Btn small kind={s.following[n] ? 'glass' : 'primary'} title={s.following[n] ? 'Following' : 'Follow'} onPress={() => follow(n)} />} />
    );
  };
  return (
    <>
      <Glass style={{ borderRadius: 18, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 12 }}>
        <Icon name="search" size={18} color={C.mute} />
        <TextInput value={q} onChangeText={setQ} placeholder="Search members by name" placeholderTextColor={C.dim} autoCorrect={false}
          style={{ flex: 1, height: 46, color: C.ink, fontFamily: 'Manrope_500Medium', fontSize: 15 }} />
      </Glass>
      {fl.length ? <><H2>Following · {fl.length}</H2><List>{fl.map(row)}</List></> : null}
      {rest.length ? <><H2>All members</H2><List>{rest.map(row)}</List></> : null}
      {!all.length ? <Mute>No one by that name.</Mute> : null}
    </>
  );
}

export { View };

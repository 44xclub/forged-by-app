import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { Pressable, Switch, TextInput, View } from 'react-native';
import { Avatar, Glass, H2, Li, List, Mute, Row, Screen, Seg, T, tap } from '../src/components/ui';
import { State, useStore } from '../src/store';
import { C } from '../src/theme';

const field = { color: C.ink, fontFamily: 'Manrope_500Medium', fontSize: 15, paddingVertical: 12 } as const;

export default function EditProfile() {
  const { s, set } = useStore();
  const pick = async () => {
    tap();
    const r = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1], quality: 0.7 });
    if (!r.canceled && r.assets[0]) set((x) => ({ ...x, photo: r.assets[0].uri }));
  };
  const priv = (patch: Partial<State['priv']>) => set((x) => ({ ...x, priv: { ...x.priv, ...patch } }));
  const item = (k: 'stats' | 'prog' | 'lifts' | 'posts', l: string, sub: string) => (
    <Li key={k} title={l} sub={sub} right={<Switch value={s.priv[k]} onValueChange={(v) => priv({ [k]: v })} trackColor={{ true: C.acc, false: 'rgba(255,255,255,0.15)' }} thumbColor="#fff" disabled={s.priv.vis === 'me'} />} />
  );
  return (
    <Screen title="Edit profile" back={() => router.back()}>
      <Pressable onPress={pick} style={{ alignItems: 'center', gap: 8 }} accessibilityLabel="Change profile photo">
        <Avatar name={s.name} size={96} photo={s.photo} />
        <T size={13} w="semi" color={C.acc}>{s.photo ? 'Change photo' : 'Add photo'}</T>
      </Pressable>
      {s.photo ? <Pressable onPress={() => set((x) => ({ ...x, photo: undefined }))} style={{ alignSelf: 'center' }}><Mute size={12}>Remove photo</Mute></Pressable> : null}
      <Glass style={{ borderRadius: 20, paddingHorizontal: 14 }}>
        <Mute size={11} style={{ marginTop: 10 }}>Name</Mute>
        <TextInput value={s.name} onChangeText={(v) => set((x) => ({ ...x, name: v }))} style={field} placeholderTextColor={C.dim} />
        <View style={{ height: 1, backgroundColor: C.line }} />
        <Mute size={11} style={{ marginTop: 10 }}>Bio</Mute>
        <TextInput value={s.bio} onChangeText={(v) => set((x) => ({ ...x, bio: v.slice(0, 150) }))} multiline style={[field, { minHeight: 70, textAlignVertical: 'top' }]} placeholder="A line about you and your training" placeholderTextColor={C.dim} />
        <Mute size={11} style={{ textAlign: 'right', marginBottom: 8 }}>{s.bio.length}/150</Mute>
      </Glass>
      <H2>Who can see your profile</H2>
      <Seg value={s.priv.vis} onChange={(v) => priv({ vis: v })} options={[['everyone', 'Everyone'], ['followers', 'Followers'], ['me', 'Only me']]} />
      <List>
        {item('stats', 'Stats', 'Workouts, streak, member since')}
        {item('prog', 'Current programme', 'What you are training on')}
        {item('lifts', 'Best lifts', 'Your top squat, bench and deadlift')}
        {item('posts', 'Recent posts', 'Your posts in the community')}
      </List>
      <Mute size={12} style={{ color: C.dim }}>Body data like weight, photos and sleep is never shown on your profile.</Mute>
      <Row style={{ justifyContent: 'center' }}><Pressable onPress={() => router.push({ pathname: '/profile/[name]', params: { name: 'me' } })} style={{ padding: 10 }}><T size={13} w="semi" color={C.soft}>See your profile</T></Pressable></Row>
    </Screen>
  );
}

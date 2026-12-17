import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { LineChart } from '../../src/components/charts';
import { Card, Mute, Row, Screen, Seg, T, Tile, tap } from '../../src/components/ui';
import { TRENDS, series } from '../../src/data/body';
import { C } from '../../src/theme';

export default function Trends() {
  const p = useLocalSearchParams<{ k?: string }>();
  const [k, setK] = useState(p.k && TRENDS[p.k] ? p.k : 'hrv');
  const [per, setPer] = useState<'7' | '30' | '90'>('30');
  const n = Number(per), [, u, c, b, amp, sd] = TRENDS[k];
  const raw = series(n + 6, b, amp, sd + n, k === 'weight' ? -0.03 : 0), win = n > 30 ? 7 : n > 7 ? 3 : 1;
  const v = raw.slice(6).map((_, i) => +(raw.slice(i + 7 - win, i + 7).reduce((x, y) => x + y, 0) / win).toFixed(1));
  const avg = v.reduce((x, y) => x + y, 0) / v.length, mn = Math.min(...v), mx = Math.max(...v);
  const f = (x: number) => (x >= 100 ? Math.round(x).toLocaleString('en-GB') : x.toFixed(1));
  return (
    <Screen title="Trends" back={() => router.back()}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {Object.entries(TRENDS).map(([kk, t]) => (
          <Pressable key={kk} onPress={() => { tap(); setK(kk); }} style={{ height: 34, paddingHorizontal: 14, borderRadius: 17, justifyContent: 'center', borderWidth: 1, borderColor: k === kk ? 'rgba(255,255,255,0.35)' : C.line, backgroundColor: k === kk ? 'rgba(255,255,255,0.12)' : C.card }}>
            <T size={13} w={k === kk ? 'semi' : 'med'} color={k === kk ? '#fff' : C.mute}>{t[0]}</T>
          </Pressable>
        ))}
      </ScrollView>
      <Card>
        <Row style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <View><Mute size={12}>{per}-day average</Mute><Row style={{ alignItems: 'baseline', gap: 4 }}><T size={40} w="light" style={{ letterSpacing: -1 }}>{f(avg)}</T><Mute>{u}</Mute></Row></View>
          <View style={{ width: 150 }}><Seg value={per} onChange={setPer} options={[['7', '7D'], ['30', '30D'], ['90', '90D']]} /></View>
        </Row>
        <View style={{ marginTop: 14 }}><LineChart v={v} col={c} h={150} /></View>
        <Row style={{ justifyContent: 'space-between', marginTop: 6 }}><Mute size={11}>{per} days ago</Mute><Mute size={11}>Today</Mute></Row>
      </Card>
      <Row style={{ gap: 8 }}>{([['Low', mn], ['Average', avg], ['High', mx]] as const).map(([l, x]) => <Tile key={l} center label={l} value={f(x)} sub={u} />)}</Row>
    </Screen>
  );
}

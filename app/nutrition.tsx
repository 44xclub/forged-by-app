import { router } from 'expo-router';
import { Pressable, View } from 'react-native';
import { Icon } from '../src/components/Icon';
import { Bar, Btn, Card, Label, Mute, Row, Screen, T, tap } from '../src/components/ui';
import { MEALS, dayKey, dayTotals, entryMacros, foodById, useStore } from '../src/store';
import { C } from '../src/theme';

const amt = (food: string, qty: number) => { const f = foodById(food); return f.unit === 'serving' ? `${+(qty / f.per).toFixed(2)} × ${f.label}` : `${Math.round(qty)} ${f.unit}`; };

export default function Nutrition() {
  const { s, set } = useStore();
  const d = dayKey(), day = s.food[d] || {}, t = dayTotals(s), T0 = s.targets, rem = T0.kcal - t.kcal;
  const water = s.water[d] || 0;
  const kP = t.p * 4, kC = t.c * 4, kF = t.f * 9, kT = kP + kC + kF || 1, fill = Math.min(100, (t.kcal / T0.kcal) * 100);

  return (
    <Screen title="Nutrition" sub="Today" back={() => router.back()}>
      <Card>
        <Row style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <View><Label>Calories</Label><Row style={{ alignItems: 'flex-end', gap: 4 }}><T size={34} w="light">{Math.round(t.kcal).toLocaleString('en-GB')}</T><Mute style={{ marginBottom: 7 }}>/ {T0.kcal.toLocaleString('en-GB')}</Mute></Row></View>
          <View style={{ alignItems: 'flex-end' }}><T size={20} w="light" color={rem >= 0 ? C.acc : C.ink}>{Math.abs(Math.round(rem)).toLocaleString('en-GB')}</T><Mute size={12}>{rem >= 0 ? 'kcal left' : 'kcal over'}</Mute></View>
        </Row>
        <Row style={{ height: 8, borderRadius: 6, overflow: 'hidden', marginTop: 12, backgroundColor: 'rgba(255,255,255,0.08)', gap: 2 }}>
          <View style={{ width: `${fill * kP / kT}%`, height: '100%', backgroundColor: C.acc }} />
          <View style={{ width: `${fill * kC / kT}%`, height: '100%', backgroundColor: C.blue }} />
          <View style={{ width: `${fill * kF / kT}%`, height: '100%', backgroundColor: C.pink }} />
        </Row>
        <Row style={{ gap: 10, marginTop: 14 }}>
          {([['Protein', t.p, T0.p, C.acc], ['Carbs', t.c, T0.c, C.blue], ['Fat', t.f, T0.f, C.pink]] as const).map(([l, v, tg, col]) => (
            <View key={l} style={{ flex: 1, gap: 3 }}>
              <Mute size={12}>{l}</Mute>
              <T size={18} w="light">{Math.round(v)}<T size={11} color={C.mute}>/{tg}g</T></T>
              <Bar pct={(v / tg) * 100} color={col} />
            </View>
          ))}
        </Row>
      </Card>

      <Card>
        <Row style={{ justifyContent: 'space-between' }}><Label>Water</Label><T size={13}>{(water / 1000).toFixed(2)} <T size={13} color={C.mute}>/ 3 L</T></T></Row>
        <Row style={{ gap: 4, marginTop: 10 }}>{Array.from({ length: 12 }, (_, i) => <View key={i} style={{ flex: 1, height: 20, borderRadius: 5, backgroundColor: i < Math.round(water / 250) ? C.blue : 'rgba(255,255,255,0.08)' }} />)}</Row>
        <Row style={{ gap: 8, marginTop: 10 }}>
          {[-250, 250, 500].map((ml) => <Btn key={ml} small title={`${ml > 0 ? '+' : '−'} ${Math.abs(ml)} ml`} style={{ flex: 1 }} onPress={() => set((x) => ({ ...x, water: { ...x.water, [d]: Math.max(0, (x.water[d] || 0) + ml) } }))} />)}
        </Row>
      </Card>

      {MEALS.map((m) => {
        const list = day[m] || [];
        const k = list.reduce((n, e) => n + entryMacros(e).kcal, 0);
        return (
          <Card key={m}>
            <Row style={{ justifyContent: 'space-between' }}><T w="semi">{m}</T><Mute>{Math.round(k)} kcal</Mute></Row>
            {list.map((e, i) => {
              const x = entryMacros(e);
              return (
                <Row key={i} style={{ minHeight: 52, gap: 8, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.07)' }}>
                  <Pressable style={{ flex: 1 }} onPress={() => router.push({ pathname: '/food-add', params: { meal: m, food: e.food, idx: String(i) } })}>
                    <T size={14}>{foodById(e.food).name}</T>
                    <Mute size={12}>{amt(e.food, e.qty)} · P {Math.round(x.p)} · C {Math.round(x.c)} · F {Math.round(x.f)}</Mute>
                  </Pressable>
                  <Mute>{Math.round(x.kcal)}</Mute>
                  <Pressable accessibilityLabel="Remove" onPress={() => { tap(); set((y) => ({ ...y, food: { ...y.food, [d]: { ...y.food[d], [m]: (y.food[d]?.[m] || []).filter((_, j) => j !== i) } } })); }} style={{ padding: 8 }}>
                    <Icon name="x" size={14} color={C.dim} />
                  </Pressable>
                </Row>
              );
            })}
            <Btn small title="Add food" icon="plus" style={{ marginTop: 10, alignSelf: 'flex-start' }} onPress={() => router.push({ pathname: '/food-add', params: { meal: m } })} />
          </Card>
        );
      })}
      <Mute size={12} style={{ textAlign: 'center' }}>Sample food list. A full food database and barcode scanning come next.</Mute>
    </Screen>
  );
}

import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '../src/components/Icon';
import { Btn, IconBtn, Mute, Row, Seg, T, tap } from '../src/components/ui';
import { FOODS } from '../src/data/seed';
import { MEALS, dayKey, foodById, useStore } from '../src/store';
import { C } from '../src/theme';

export default function FoodAdd() {
  const p = useLocalSearchParams<{ meal?: string; food?: string; idx?: string }>();
  const { s, set } = useStore();
  const ins = useSafeAreaInsets();
  const d = dayKey();
  const editing = p.idx !== undefined;
  const [meal, setMeal] = useState(p.meal || (new Date().getHours() < 11 ? 'Breakfast' : new Date().getHours() < 15 ? 'Lunch' : new Date().getHours() < 21 ? 'Dinner' : 'Snacks'));
  const [q, setQ] = useState('');
  const [pick, setPick] = useState<string | null>(p.food || null);
  const startQty = editing && p.food ? s.food[d]?.[meal]?.[Number(p.idx)]?.qty : undefined;
  const [amount, setAmount] = useState(() => { if (!p.food) return ''; const f = foodById(p.food); const qty = startQty ?? f.per; return String(f.unit === 'serving' ? +(qty / f.per).toFixed(2) : qty); });
  const list = useMemo(() => FOODS.filter((f) => f.name.toLowerCase().includes(q.toLowerCase())), [q]);

  const choose = (id: string) => { tap(); const f = foodById(id); setPick(id); setAmount(String(f.unit === 'serving' ? 1 : f.per)); };
  const f = pick ? foodById(pick) : null;
  const n = parseFloat(amount) || 0;
  const qty = f ? (f.unit === 'serving' ? n * f.per : n) : 0;
  const k = f ? qty / f.per : 0;

  const save = () => {
    if (!f || qty <= 0) return;
    set((x) => {
      const day = { ...(x.food[d] || {}) };
      const arr = [...(day[meal] || [])];
      if (editing) arr[Number(p.idx)] = { food: f.id, qty }; else arr.push({ food: f.id, qty });
      day[meal] = arr;
      return { ...x, food: { ...x.food, [d]: day } };
    });
    router.back();
  };

  return (
    <View style={{ flex: 1, backgroundColor: C.sheet, paddingTop: 14 }}>
      <Row style={{ paddingHorizontal: 16, gap: 10 }}>
        <IconBtn icon={f && !editing ? 'back' : 'x'} label={f && !editing ? 'Back to search' : 'Close'} onPress={() => (f && !editing ? setPick(null) : router.back())} />
        <T size={17} w="semi" style={{ flex: 1, textAlign: 'center' }}>{editing ? 'Edit food' : 'Add food'}</T>
        <View style={{ width: 40 }} />
      </Row>
      <View style={{ paddingHorizontal: 16, paddingTop: 12 }}>
        <Seg value={meal} onChange={setMeal} options={MEALS.map((m) => [m, m] as [string, string])} />
      </View>
      {!f ? (
        <>
          <Row style={{ margin: 16, marginBottom: 6, paddingHorizontal: 12, gap: 8, borderRadius: 14, backgroundColor: C.card, borderWidth: 1, borderColor: C.line }}>
            <Icon name="search" size={18} color={C.dim} />
            <TextInput autoFocus value={q} onChangeText={setQ} placeholder="Search foods" placeholderTextColor={C.dim} style={{ flex: 1, height: 46, color: C.ink, fontFamily: 'Manrope_500Medium', fontSize: 15 }} />
          </Row>
          <ScrollView contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: ins.bottom + 20 }} keyboardShouldPersistTaps="handled">
            {list.map((x) => (
              <Pressable key={x.id} onPress={() => choose(x.id)} style={{ minHeight: 56, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.07)' }}>
                <View style={{ flex: 1 }}><T size={15}>{x.name}</T><Mute size={12}>{x.label} · {x.kcal} kcal · {x.p}g protein</Mute></View>
                <Icon name="plus" size={18} color={C.acc} />
              </Pressable>
            ))}
            {!list.length ? <Mute style={{ padding: 12 }}>No foods match "{q}".</Mute> : null}
          </ScrollView>
        </>
      ) : (
        <ScrollView contentContainerStyle={{ padding: 16, gap: 14 }} keyboardShouldPersistTaps="handled">
          <View><T size={20} w="semi">{f.name}</T><Mute>{f.label} = {f.kcal} kcal</Mute></View>
          <Row style={{ gap: 10 }}>
            <TextInput value={amount} onChangeText={(v) => setAmount(v.replace(/[^0-9.]/g, ''))} keyboardType="decimal-pad" selectTextOnFocus accessibilityLabel="Amount"
              style={{ flex: 1, height: 56, borderRadius: 14, paddingHorizontal: 14, backgroundColor: C.card, borderWidth: 1, borderColor: C.line, color: C.ink, fontFamily: 'Manrope_300Light', fontSize: 28 }} />
            <T size={16} color={C.mute}>{f.unit === 'serving' ? `× ${f.label}` : f.unit}</T>
          </Row>
          <Row style={{ gap: 8, flexWrap: 'wrap' }}>
            {(f.unit === 'serving' ? [0.5, 1, 1.5, 2] : [f.per / 2, f.per, f.per * 1.5, f.per * 2].map(Math.round)).map((v) => (
              <Btn key={v} small title={String(v)} onPress={() => setAmount(String(v))} />
            ))}
          </Row>
          <Row style={{ gap: 8 }}>
            {([['kcal', f.kcal * k, ''], ['Protein', f.p * k, 'g'], ['Carbs', f.c * k, 'g'], ['Fat', f.f * k, 'g']] as const).map(([l, v, u]) => (
              <View key={l} style={{ flex: 1, padding: 10, borderRadius: 14, backgroundColor: C.card, borderWidth: 1, borderColor: C.line }}>
                <Mute size={11}>{l}</Mute><T size={18} w="light">{Math.round(v)}{u}</T>
              </View>
            ))}
          </Row>
          <Btn kind="solid" title={editing ? 'Update' : `Add to ${meal}`} disabled={qty <= 0} onPress={save} />
        </ScrollView>
      )}
    </View>
  );
}

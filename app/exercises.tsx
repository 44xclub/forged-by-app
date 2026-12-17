import { router } from 'expo-router';
import { Li, List, Screen } from '../src/components/ui';
import { EXERCISES } from '../src/data/seed';

export default function Exercises() {
  return (
    <Screen title="Exercises" back={() => router.back()}>
      <List>{Object.entries(EXERCISES).map(([id, E]) => <Li key={id} title={E.name} sub={E.muscle} onPress={() => router.push({ pathname: '/exercise/[id]', params: { id } })} />)}</List>
    </Screen>
  );
}

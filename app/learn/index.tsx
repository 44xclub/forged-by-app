import { router } from 'expo-router';
import { LearnBody } from '../../src/components/Learn';
import { Screen } from '../../src/components/ui';

export default function Learn() {
  return <Screen title="Education" back={() => router.back()}><LearnBody /></Screen>;
}

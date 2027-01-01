import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { goBack } from '../../src/nav';
import { Questions, steps, useComplete } from '../../src/questions';
import { C } from '../../src/theme';
import { CTA, Heading, Note, Page, RoundButton, Sub, T } from '../../src/ui';

export default function Step() {
  const params = useLocalSearchParams<{ n: string }>();
  const n = Math.min(12, Math.max(1, Number(params.n) || 1));
  const step = steps[n - 1];
  const complete = useComplete(step.group);
  const next = () => (n === 12 ? router.push('/selfie') : router.push({ pathname: '/step/[n]', params: { n: String(n + 1) } }));
  return (
    <Page
      header={<View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <RoundButton icon="back" label="Back" onPress={goBack} />
        <View accessible accessibilityRole="progressbar" accessibilityLabel={`Step ${n} of 12`} style={{ flex: 1, height: 6, borderRadius: 3, backgroundColor: C.off }}><View style={{ width: `${(n / 12) * 100}%`, height: 6, borderRadius: 3, backgroundColor: C.crimson }} /></View>
        <T size={13} color={C.muted}>{`${n} of 12`}</T>
      </View>}
      footer={<CTA title="Continue" disabled={!complete} onPress={next} />}>
      <Heading size={30} style={{ marginTop: 6 }}>{step.title}</Heading>
      <Sub style={{ marginTop: 6, marginBottom: 16 }}>{step.sub}</Sub>
      <Questions group={step.group} />
      {n <= 2 && <Note>Your surname and exact date of birth are never shown to matches.</Note>}
    </Page>
  );
}

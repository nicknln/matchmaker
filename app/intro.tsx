import { router } from 'expo-router';
import { View } from 'react-native';
import { Icon } from '../src/icons';
import { useApp } from '../src/store';
import { C } from '../src/theme';
import { Card, CTA, Heading, Page, Sub, T, TextButton } from '../src/ui';

const parts: string[] = ['Basic info', 'Where you live', 'Education and career', 'Family', 'Photos', 'About you', 'Who you’re hoping to meet'];
export default function Intro() {
  const { loadDemo } = useApp();
  const start = () => router.push({ pathname: '/step/[n]', params: { n: '1' } });
  return (
    <Page footer={<>
      <CTA title="Start" onPress={start} />
      <TextButton title="Demo: fill it in for me" onPress={() => { loadDemo(); start(); }} />
    </>}>
      <View aria-hidden style={{ alignSelf: 'center', marginTop: 8, width: 92, height: 92, borderRadius: 46, backgroundColor: C.rose, alignItems: 'center', justifyContent: 'center' }}><Icon name="person" size={42} /></View>
      <Heading center style={{ marginTop: 16 }}>{'Let’s build\nyour profile.'}</Heading>
      <Sub center style={{ marginVertical: 12 }}>Short pages with a few questions each, then a check of your ID and a quick selfie video. You can leave and come back.</Sub>
      <Card style={{ paddingVertical: 12 }}>{parts.map((p) => <View key={p} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 6 }}><View style={{ width: 24, height: 24, borderRadius: 12, borderWidth: 1.5, borderColor: C.outline }} /><T size={16} w="medium">{p}</T></View>)}</Card>
    </Page>
  );
}

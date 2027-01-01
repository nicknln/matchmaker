import { useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { Art, type ArtName } from '../../src/art';
import { resetTo } from '../../src/nav';
import { CTA, Heading, Page, Sub, TextButton } from '../../src/ui';

type Kind = 'closed' | 'ended' | 'reported' | 'reportedPast';
const results: Record<Kind, { art: ArtName; title: string; text: string }> = {
  closed: { art: 'hourglass', title: 'Time ran out.', text: 'You didn’t decide within 5 minutes, so this profile has closed. It counts as “Not for me”, not a strike.' },
  ended: { art: 'broken', title: 'This match\nhas ended.', text: 'Your matchmakers will send you someone new when you’re ready.' },
  reported: { art: 'shield', title: 'Thank you.\nReport sent.', text: 'Your match has ended and you won’t be matched again. Your matchmakers will take it from here.' },
  reportedPast: { art: 'shield', title: 'Thank you.\nReport sent.', text: 'You won’t be matched with this person again. Your matchmakers will take it from here.' },
};
const isKind = (value: string): value is Kind => value in results;

export default function Result() {
  const { kind } = useLocalSearchParams<{ kind: string }>();
  const result = results[isKind(kind) ? kind : 'ended'];
  return (
    <Page footer={<>
      <CTA title="Back to home" onPress={() => resetTo('/home')} />
      {kind === 'ended' && <TextButton title="Chat with your matchmakers" onPress={() => resetTo('/support')} />}
    </>}>
      <View style={{ alignItems: 'center', marginTop: 90 }}><Art name={result.art} /></View>
      <Heading center style={{ marginTop: 30 }}>{result.title}</Heading>
      <Sub size={16} center style={{ marginTop: 12 }}>{result.text}</Sub>
    </Page>
  );
}

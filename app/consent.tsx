import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Icon } from '../src/icons';
import { goBack } from '../src/nav';
import { C } from '../src/theme';
import { CTA, Heading, Page, Sub, T, TextButton } from '../src/ui';

const lines: string[] = ['I’m 18 or over.', 'I agree to the terms and privacy notice.', 'I consent to my religion and ethnicity being used to find matches.'];
export default function Consent() {
  const [ticks, setTicks] = useState<boolean[]>([false, false, false]);
  const ready = ticks.every(Boolean);
  return (
    <Page back={goBack} footer={<>
      {!ready && <Sub size={14} center>Tick all three to continue</Sub>}
      <CTA title="Agree and continue" disabled={!ready} onPress={() => router.push('/intro')} />
    </>}>
      <Heading size={32} center style={{ marginTop: 20 }}>{'Welcome!\nLet’s get you set up.'}</Heading>
      <Sub center style={{ marginTop: 8, marginBottom: 24 }}>We couldn’t find a profile for this number, so we’ll create one together.</Sub>
      {lines.map((line, i) => (
        <Pressable key={line} accessibilityRole="checkbox" accessibilityLabel={line} accessibilityState={{ checked: ticks[i] }} onPress={() => setTicks(ticks.map((t, j) => (i === j ? !t : t)))}>
          <View style={{ flexDirection: 'row', gap: 12, minHeight: 52, paddingVertical: 6 }}>
            <View style={{ width: 26, height: 26, borderRadius: 8, borderWidth: 2, borderColor: ticks[i] ? C.crimson : '#9A5566', backgroundColor: ticks[i] ? C.crimson : '#fff', alignItems: 'center', justifyContent: 'center' }}>{ticks[i] && <Icon name="check" size={18} color="#fff" width={2.6} />}</View>
            <T size={14} style={{ flex: 1, paddingTop: 2 }}>{line}</T>
          </View>
        </Pressable>
      ))}
      <TextButton title="Read the terms and privacy notice" color={C.crimson} onPress={() => router.push('/terms')} />
      <Sub size={13} center style={{ marginTop: 8 }}>Your first month is free, then £3 a month.</Sub>
    </Page>
  );
}

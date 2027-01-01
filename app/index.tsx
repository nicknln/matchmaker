import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { HowArt } from '../src/art';
import { resetTo } from '../src/nav';
import { C } from '../src/theme';
import { CTA, Heading, Page, Sub, T } from '../src/ui';

const pages: { title: string; text: string }[] = [
  { title: 'One person,\nat a time.', text: 'Your matchmakers introduce you to one person at a time, so you can give each match your full attention.' },
  { title: 'Chosen for you\nby matchmakers.', text: 'They look for someone who fits what you’re hoping for, then send you their profile.' },
  { title: 'See each profile\nonce, for 5 minutes.', text: 'Take your time to read it. Profiles are private: nothing in the app can be screenshotted.' },
  { title: 'Say if you’re\ninterested.', text: 'Tap Interested or Not for me. If you’re not interested, the other person is never told.' },
  { title: 'Chat when you\nboth say yes.', text: 'A private chat opens for the two of you. Take it at your own pace.' },
];
export default function How() {
  const [page, setPage] = useState(0);
  const last = page === pages.length - 1;
  return (
    <Page footer={<CTA title={last ? 'Get started' : 'Next'} onPress={() => (last ? resetTo('/welcome') : setPage(page + 1))} />}>
      <Pressable accessibilityRole="button" accessibilityLabel="Skip" onPress={() => resetTo('/welcome')} style={{ alignSelf: 'flex-end', minHeight: 48, justifyContent: 'center', paddingHorizontal: 8 }}><T w="semi">Skip</T></Pressable>
      <View aria-hidden style={{ height: 330, borderRadius: 36, backgroundColor: C.blush, alignItems: 'center', justifyContent: 'center' }}><HowArt page={page} /></View>
      <Heading size={32} center style={{ marginTop: 26 }}>{pages[page].title}</Heading>
      <Sub size={16} center style={{ marginTop: 12 }}>{pages[page].text}</Sub>
      <View accessible accessibilityLabel={`Page ${page + 1} of 5`} style={{ flexDirection: 'row', gap: 5, justifyContent: 'center', marginTop: 20 }}>{pages.map((p, i) => <View key={p.title} style={{ width: i === page ? 20 : 7, height: 7, borderRadius: 4, backgroundColor: i === page ? C.crimson : C.outline }} />)}</View>
    </Page>
  );
}

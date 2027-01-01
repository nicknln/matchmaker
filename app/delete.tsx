import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { Icon } from '../src/icons';
import { goBack, resetTo } from '../src/nav';
import { useApp } from '../src/store';
import { C } from '../src/theme';
import { Card, CTA, Heading, Page, Pair, Pill, Popup, Sub, T, TextButton } from '../src/ui';

const points: string[] = ['Any active match ends. The other person sees “This match has ended”.', 'Your profile and photos are deleted straight away.', 'Past matches stay, shown to others as “Deleted member”.', 'Your subscription isn’t cancelled. Cancel it in the App Store or Google Play.'];
export default function Delete() {
  const { deleteAccount } = useApp();
  const [confirming, setConfirming] = useState(false);
  return (
    <Page back={goBack} footer={<>
      <CTA title="Delete my account" icon="bin" color={C.danger} onPress={() => setConfirming(true)} />
      <TextButton title="Keep my account" onPress={goBack} />
    </>} popup={confirming && (
      <Popup centered>
        <Heading size={24} center>Delete for good?</Heading>
        <Sub center style={{ marginTop: 6 }}>This can’t be undone. You’ll be signed out.</Sub>
        <Pair><Pill title="Keep account" outlined onPress={() => router.back()} /><Pill title="Delete" icon="bin" color={C.danger} onPress={() => { resetTo('/welcome'); deleteAccount(); }} /></Pair>
      </Popup>
    )}>
      <Heading style={{ marginBottom: 14 }}>{'Delete your\naccount?'}</Heading>
      <Card style={{ paddingVertical: 12 }}>{points.map((p) => <View key={p} style={{ flexDirection: 'row', gap: 14, paddingVertical: 8 }}><View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: C.crimson, alignItems: 'center', justifyContent: 'center' }}><Icon name="close" size={14} color={C.blush} /></View><T size={14} style={{ flex: 1 }}>{p}</T></View>)}</Card>
    </Page>
  );
}

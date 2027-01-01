import { useState } from 'react';
import { View } from 'react-native';
import { Icon } from '../src/icons';
import { goBack } from '../src/nav';
import { C } from '../src/theme';
import { Card, Heading, Note, Page, Pill, T } from '../src/ui';

const perks: string[] = ['One introduction at a time, picked by matchmakers', 'Profiles seen once, in private', 'A chat when you both say yes'];
export default function Subscription() {
  const [told, setTold] = useState(false);
  return (
    <Page back={goBack} footer={<View style={{ flexDirection: 'row' }}><Pill title="Manage in the App Store" outlined onPress={() => setTold(true)} /></View>}>
      <Heading style={{ marginBottom: 14 }}>Subscription</Heading>
      <Card style={{ paddingVertical: 20 }}>
        <T size={14} color={C.muted}>Free trial</T><T size={42} w="light" style={{ lineHeight: 52 }}>24 days left</T>
        <View style={{ height: 8, borderRadius: 4, backgroundColor: C.blush, marginTop: 10 }}><View style={{ width: '20%', height: 8, borderRadius: 4, backgroundColor: C.crimson }} /></View>
        <T size={14} color={C.muted} style={{ marginTop: 12 }}>Then £3 a month. Cancel any time in the App Store or Google Play.</T>
      </Card>
      <Card style={{ marginTop: 12, paddingVertical: 12 }}>{perks.map((p) => <View key={p} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 8 }}><View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: C.crimson, alignItems: 'center', justifyContent: 'center' }}><Icon name="check" size={15} color={C.blush} /></View><T style={{ flex: 1 }}>{p}</T></View>)}</Card>
      {told && <Note icon="eye" style={{ marginTop: 14 }}>Demo: this would open your subscriptions in the App Store.</Note>}
    </Page>
  );
}

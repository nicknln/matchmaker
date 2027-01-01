import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { goBack } from '../../src/nav';
import { useApp } from '../../src/store';
import { C } from '../../src/theme';
import { CTA, Heading, Note, Page, Pair, Pill, Popup, Sub, T } from '../../src/ui';

export default function Past() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { past, asked, setAsked } = useApp();
  const [asking, setAsking] = useState(false);
  const item = past.find((p) => p.id === id);
  if (!item) return <Page back={goBack}><Heading>Match not found</Heading></Page>;
  return (
    <Page back={goBack} popup={asking && (
      <Popup>
        <Heading size={26}>Ask to be matched again?</Heading>
        <Sub style={{ marginTop: 10 }}>We’ll send your request to your matchmakers. They decide whether to go ahead, and the other person isn’t told.</Sub>
        <Pair><Pill title="Cancel" outlined onPress={() => setAsking(false)} /><Pill title="Send request" onPress={() => { setAsked([...asked, id]); setAsking(false); }} /></Pair>
      </Popup>
    )}>
      <View aria-hidden style={{ alignSelf: 'center', marginTop: 16, width: 130, height: 130, borderRadius: 65, backgroundColor: C.rose, alignItems: 'center', justifyContent: 'center' }}><T size={56} w="light">{item.letter || '•'}</T></View>
      <Heading center style={{ marginTop: 18 }}>{item.name}</Heading>
      <Sub size={16} center style={{ marginTop: 4, marginBottom: 18 }}>{item.long}</Sub>
      <Note style={{ marginBottom: 16 }}>Profile details are hidden for privacy reasons.</Note>
      {item.reported ? <Note icon="shield">You reported this person, so you won’t be matched again.</Note> : !item.letter ? null : asked.includes(id) ? <Note icon="check">Request sent. Your matchmakers will decide whether to go ahead.</Note> : <CTA title="Ask to be matched again" onPress={() => setAsking(true)} />}
      {!item.reported && <View style={{ flexDirection: 'row', marginTop: 10 }}><Pill title="Report a problem" icon="flag" color={C.danger} outlined onPress={() => router.push({ pathname: '/report', params: { from: 'past', id } })} /></View>}
    </Page>
  );
}

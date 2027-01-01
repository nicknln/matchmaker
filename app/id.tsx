import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { Icon } from '../src/icons';
import { goBack } from '../src/nav';
import { C } from '../src/theme';
import { CTA, Heading, Note, Page, Pill, Seg, Sub, T } from '../src/ui';

export default function IdCheck() {
  const [document, setDocument] = useState('Passport');
  const [taken, setTaken] = useState(false);
  const choose = (next: string) => { setDocument(next); setTaken(false); };
  return (
    <Page back={goBack} footer={<CTA title="Continue" disabled={!taken} onPress={() => router.push('/selfie')} />}>
      <Heading size={30} style={{ marginTop: 6 }}>Check your ID</Heading>
      <Sub style={{ marginTop: 6, marginBottom: 16 }}>Everyone is checked, so you know the people you meet are real and over 18.</Sub>
      <Seg label="Which ID will you use?" options={['Passport', 'Driving licence']} value={document} onChange={choose} />
      <View accessible accessibilityLabel={taken ? `${document} photo taken` : `No ${document.toLowerCase()} photo yet`} style={{ height: 210, borderRadius: 28, marginTop: 6, alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: taken ? C.blush : 'transparent', borderWidth: 1.5, borderStyle: taken ? 'solid' : 'dashed', borderColor: taken ? C.crimson : C.outline }}>
        <Icon name={taken ? 'check' : 'camera'} size={40} color={taken ? C.crimson : C.muted} />
        <T w="semi">{taken ? `${document} added` : 'Photo page, flat and in good light'}</T>
      </View>
      <View style={{ flexDirection: 'row', marginVertical: 16 }}><Pill title={taken ? 'Take it again' : 'Take demo photo'} icon="camera" outlined onPress={() => setTaken(!taken)} /></View>
      <Note>Your ID is checked by a specialist company. We only get the result, your name and your date of birth. We never store the picture.</Note>
    </Page>
  );
}

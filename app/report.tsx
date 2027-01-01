import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { goBack, resetTo } from '../src/nav';
import { useApp } from '../src/store';
import { C } from '../src/theme';
import { CTA, Heading, Input, Note, Page, Reasons, Sub } from '../src/ui';

export default function Report() {
  const { report } = useApp();
  const { from, id } = useLocalSearchParams<{ from?: string; id?: string }>();
  const past = from === 'past';
  const [reason, setReason] = useState('');
  const [details, setDetails] = useState('');
  return (
    <Page back={goBack} footer={<CTA title="Send report" icon="flag" color={C.danger} disabled={!reason} onPress={() => { report(past ? id : undefined); resetTo({ pathname: '/result/[kind]', params: { kind: past ? 'reportedPast' : 'reported' } }); }} />}>
      <Heading size={30} style={{ marginTop: 8 }}>Report a problem</Heading>
      <Sub style={{ marginTop: 8, marginBottom: 16 }}>What happened?</Sub>
      <Reasons options={['Harassment', 'Inappropriate content', 'Fake profile', 'Asking for money', 'Other']} value={reason} onChange={setReason} />
      <View style={{ height: 10 }} />
      <Input label="Details (optional)" value={details} onChangeText={setDetails} multiline style={{ minHeight: 60 }} />
      <Note icon="shield">{past ? 'You won’t be matched with this person again. Matchmakers can read your old chat and will decide what happens next.' : from === 'profile' ? 'This profile closes and counts as “Not for me”. You won’t be matched again. Matchmakers will decide what happens next.' : 'Your match ends straight away and you won’t be matched again. Matchmakers will read this chat and decide what happens next.'}</Note>
    </Page>
  );
}

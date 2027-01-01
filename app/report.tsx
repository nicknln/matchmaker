import { useState } from 'react';
import { View } from 'react-native';
import { goBack, resetTo } from '../src/nav';
import { useApp } from '../src/store';
import { C } from '../src/theme';
import { CTA, Heading, Input, Note, Page, Reasons, Sub } from '../src/ui';

export default function Report() {
  const { endMatch } = useApp();
  const [reason, setReason] = useState('');
  const [details, setDetails] = useState('');
  return (
    <Page back={goBack} footer={<CTA title="Send report" icon="flag" color={C.danger} disabled={!reason} onPress={() => { endMatch(); resetTo({ pathname: '/result/[kind]', params: { kind: 'reported' } }); }} />}>
      <Heading size={30} style={{ marginTop: 8 }}>Report a problem</Heading>
      <Sub style={{ marginTop: 8, marginBottom: 16 }}>What happened?</Sub>
      <Reasons options={['Harassment', 'Inappropriate content', 'Fake profile', 'Asking for money', 'Other']} value={reason} onChange={setReason} />
      <View style={{ height: 10 }} />
      <Input label="Details (optional)" value={details} onChangeText={setDetails} multiline style={{ minHeight: 60 }} />
      <Note icon="shield">Your match ends straight away and you won’t be matched again. Matchmakers will read this chat and decide what happens next.</Note>
    </Page>
  );
}

import { useState } from 'react';
import { goBack } from '../src/nav';
import { CTA, Heading, Input, Note, Page, Seg } from '../src/ui';

export default function Feedback() {
  const [type, setType] = useState('Suggestion');
  const [text, setText] = useState('It would be great to see how many days I have left from the home screen.');
  const [sent, setSent] = useState(false);
  return (
    <Page back={goBack} footer={<CTA title={sent ? 'Done' : 'Send feedback'} disabled={!text.trim()} onPress={() => (sent ? goBack() : setSent(true))} />}>
      <Heading style={{ marginBottom: 14 }}>Send feedback</Heading>
      {sent ? <Note icon="check">Thank you. Your feedback has been sent.</Note> : <>
        <Seg label="Type" options={['Bug', 'Suggestion']} value={type} onChange={setType} />
        <Input label={type === 'Bug' ? 'What went wrong?' : 'What would make the app better?'} value={text} onChangeText={setText} multiline style={{ height: 140, textAlignVertical: 'top' }} />
      </>}
    </Page>
  );
}

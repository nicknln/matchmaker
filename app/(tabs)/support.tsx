import { useRef, useState } from 'react';
import { ScrollView, View, type ScrollViewInstance } from 'react-native';
import { useApp } from '../../src/store';
import { Bubble, Composer, Heading, Screen, Sub } from '../../src/ui';

export default function Support() {
  const { support, sendSupport } = useApp();
  const [text, setText] = useState('');
  const list = useRef<ScrollViewInstance>(null);
  return (
    <Screen edges={['top']}>
      <View style={{ flex: 1, paddingHorizontal: 20, paddingTop: 8 }}>
        <Heading size={28}>Chat with matchmakers</Heading>
        <Sub size={14} style={{ marginTop: 4 }}>Usually replies the same day</Sub>
        <ScrollView ref={list} style={{ flex: 1 }} contentContainerStyle={{ gap: 10, paddingVertical: 16 }} keyboardShouldPersistTaps="handled" keyboardDismissMode="interactive" onContentSizeChange={() => list.current?.scrollToEnd()}>{support.map((m) => <Bubble key={m.id} message={m} />)}</ScrollView>
        <Composer placeholder="Write to your matchmakers" value={text} onChange={setText} onSend={() => { sendSupport(text.trim()); setText(''); }} />
      </View>
    </Screen>
  );
}

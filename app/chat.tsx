import { router, useFocusEffect } from 'expo-router';
import { useCallback, useRef, useState, type ReactNode } from 'react';
import { Keyboard, Pressable, ScrollView, View, type ScrollViewInstance } from 'react-native';
import { Circles } from '../src/art';
import { Icon, type IconName } from '../src/icons';
import { resetTo } from '../src/nav';
import { looksLikeContact, useApp } from '../src/store';
import { C } from '../src/theme';
import { Avatar, Bubble, Composer, Heading, Pair, Pill, Popup, Reasons, RoundButton, Rows, Screen, Sub, T } from '../src/ui';

type Sheet = 'options' | 'end' | 'contact';
function Option({ title, icon, danger = false, onPress }: { title: string; icon: IconName; danger?: boolean; onPress: () => void }) {
  const color = danger ? C.danger : C.ink;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={title} onPress={onPress}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 12 }}><View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: danger ? C.pink : C.soft, alignItems: 'center', justifyContent: 'center' }}><Icon name={icon} color={color} /></View><T w="semi" color={color}>{title}</T></View>
    </Pressable>
  );
}
const Privacy = () => <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 }}><Icon name="lock" size={15} color={C.muted} /><T size={12.5} color={C.muted}>Matchmakers read this chat only if it’s reported.</T></View>;

export default function Chat() {
  const { messages, draft, setDraft, typing, send, endMatch, match, home, notice, clearNotice } = useApp();
  const [sheet, setSheet] = useState<Sheet | null>(null);
  const [reason, setReason] = useState('');
  const list = useRef<ScrollViewInstance>(null);
  const open = (next: Sheet) => { Keyboard.dismiss(); setSheet(next); };
  const close = () => setSheet(null);
  useFocusEffect(useCallback(() => {
    if (home === 'matched') return;
    if (notice === 'ended') clearNotice();
    resetTo({ pathname: '/result/[kind]', params: { kind: 'ended' } });
  }, [home, notice, clearNotice]));
  const lastMine = messages.findLast((m) => m.mine);

  const popups: Record<Sheet, ReactNode> = {
    options: (
      <Popup>
        <Heading size={26} style={{ marginBottom: 16 }}>{`Your chat with ${match}`}</Heading>
        <Rows>{[
          <Option key="r" title="Report this chat" icon="flag" danger onPress={() => { close(); router.push({ pathname: '/report', params: { from: 'chat' } }); }} />,
          <Option key="e" title="End match" icon="broken" danger onPress={() => setSheet('end')} />,
          <Option key="c" title="Chat with your matchmakers" icon="chat" onPress={() => resetTo('/support')} />,
        ]}</Rows>
        <Pair><Pill title="Close" outlined onPress={close} /></Pair>
      </Popup>
    ),
    end: (
      <Popup>
        <Heading size={26}>End this match?</Heading>
        <Sub style={{ marginVertical: 10 }}>{`${match} will see “This match has ended”. Tell your matchmakers why; only they will see it.`}</Sub>
        <Reasons options={['Different goals', 'Not what I expected', 'Other']} value={reason} onChange={setReason} />
        <Pair><Pill title="Keep match" outlined onPress={close} /><Pill title="End match" icon="broken" color={C.danger} onPress={endMatch} /></Pair>
      </Popup>
    ),
    contact: (
      <Popup centered>
        <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: C.blush, alignItems: 'center', justifyContent: 'center' }}><Icon name="shield" size={26} /></View>
        <Heading size={24} center style={{ marginTop: 12 }}>Be careful with contact details</Heading>
        <Sub center style={{ marginTop: 6 }}>That looks like a phone number, email or social handle. Only share it when you feel sure.</Sub>
        <Pair><Pill title="Edit message" outlined onPress={close} /><Pill title="Send anyway" onPress={() => { close(); send(); }} /></Pair>
      </Popup>
    ),
  };

  return (
    <Screen popup={sheet && popups[sheet]}>
      <View style={{ flex: 1, paddingHorizontal: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 8 }}>
          <RoundButton icon="back" label="Back" onPress={() => resetTo('/matches')} />
          <View style={{ flex: 1, height: 48, borderRadius: 24, backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 2 }}><Avatar name={match} size={44} /><View><T w="semi" style={{ lineHeight: 19 }}>{match}</T><T size={12} color={C.muted} style={{ lineHeight: 16 }}>Matched today</T></View></View>
          <RoundButton icon="dots" label="More options" onPress={() => open('options')} />
        </View>
        {messages.length === 0 ? (
          <View style={{ flex: 1 }}>
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}><Circles width={190} /><Heading size={26} center style={{ marginTop: 20 }}>It’s a match!</Heading><Sub center>{`Say salaam to ${match}.`}</Sub></View>
            <Privacy />
          </View>
        ) : (
          <ScrollView ref={list} style={{ flex: 1 }} contentContainerStyle={{ gap: 10, paddingVertical: 10 }} keyboardShouldPersistTaps="handled" keyboardDismissMode="interactive" onContentSizeChange={() => list.current?.scrollToEnd()}>
            <Privacy />
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}><View style={{ flex: 1, height: 1, backgroundColor: C.line }} /><T size={13} w="semi" color={C.muted}>Today</T><View style={{ flex: 1, height: 1, backgroundColor: C.line }} /></View>
            {messages.map((m) => <Bubble key={m.id} message={m} seen={m.id === lastMine?.id && m.seen} />)}
            {typing && <T size={13} color={C.muted}>{`${match} is typing…`}</T>}
          </ScrollView>
        )}
        <Composer placeholder={`Write to ${match}`} value={draft} onChange={setDraft} onSend={() => (looksLikeContact(draft) ? open('contact') : send())} />
      </View>
    </Screen>
  );
}

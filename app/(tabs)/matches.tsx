import { router } from 'expo-router';
import { Pressable, View } from 'react-native';
import { Icon } from '../../src/icons';
import { useApp } from '../../src/store';
import { C, shadow } from '../../src/theme';
import { Avatar, Heading, Page, RoundButton, Sub, T } from '../../src/ui';

type RowProps = { letter?: string; name: string; detail: string; onPress: () => void };
function Row({ letter, name, detail, onPress }: RowProps) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${name}, ${detail}`} onPress={onPress}>
      <View style={[{ flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 14, paddingVertical: 12, borderRadius: 26, backgroundColor: '#fff' }, shadow]}>
        {letter ? <View style={{ width: 56, height: 56, borderRadius: 16, backgroundColor: C.pink, opacity: 0.6, alignItems: 'center', justifyContent: 'center' }}><T size={22} w="medium">{letter === 'D' ? '•' : letter}</T></View> : <Avatar name="Hassan" size={56} />}
        <View style={{ flex: 1 }}><T size={17} w="semi">{name}</T><T size={14} color={C.muted} numberOfLines={1}>{detail}</T></View>
        <Icon name="next" size={18} />
      </View>
    </Pressable>
  );
}
export default function Matches() {
  const { home, messages, past } = useApp();
  return (
    <Page edges={['top']}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}><Heading>Your matches</Heading><RoundButton icon="bell" label="Notifications" onPress={() => router.push('/notifications')} /></View>
      {home === 'matched' && <>
        <T size={16} w="semi" style={{ marginTop: 20, marginBottom: 10 }}>Talking</T>
        <Row name="Hassan" detail={messages.at(-1)?.text ?? 'Say salaam to Hassan'} onPress={() => router.push('/chat')} />
      </>}
      <T size={16} w="semi" style={{ marginTop: 22, marginBottom: 10 }}>Past matches</T>
      <View style={{ gap: 8 }}>{past.map((p) => <Row key={p.id} letter={p.id} name={p.name} detail={p.detail} onPress={() => router.push({ pathname: '/past/[id]', params: { id: p.id } })} />)}</View>
      <Sub size={13} style={{ marginTop: 14 }}>Closed profiles can’t be reopened.</Sub>
    </Page>
  );
}

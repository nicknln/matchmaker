import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Image, Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '../src/icons';
import { resetTo } from '../src/nav';
import { profiles } from '../src/people';
import { useApp } from '../src/store';
import { C, shadow } from '../src/theme';
import { Chips, Countdown, Facts, Heading, Pair, Pill, Popup, Reasons, RoundButton, Section, Sub, T, TextButton, people } from '../src/ui';

const common: string[] = ['Both live in London', 'Both also based in Birmingham', 'Both British citizens', 'Both have a master’s degree', 'Both open to living with in-laws', 'Both enjoy walking'];
const HERO = 480;

export default function Profile() {
  const { interests, interested, notForMe, match, me, notice, clearNotice } = useApp();
  const them = profiles[match];
  const insets = useSafeAreaInsets();
  const [popup, setPopup] = useState<'leave' | 'reject' | null>(null);
  const [reason, setReason] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useFocusEffect(useCallback(() => {
    if (notice !== 'closed') return;
    clearNotice();
    resetTo({ pathname: '/result/[kind]', params: { kind: 'closed' } });
  }, [notice, clearNotice]));

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <View style={{ flex: 1 }} aria-hidden={!!popup} importantForAccessibility={popup ? 'no-hide-descendants' : 'auto'}>
        <ScrollView style={{ flex: 1 }} scrollEventThrottle={32} onScroll={(e) => setScrolled(e.nativeEvent.contentOffset.y > 300)} showsVerticalScrollIndicator={false}>
          <View style={{ height: HERO, overflow: 'hidden', backgroundColor: C.rose }}>
            <Image accessible accessibilityLabel={`Portrait of ${match}`} source={people[match]} resizeMode="cover" style={{ position: 'absolute', alignSelf: 'center', top: 44, width: 400, height: 400 }} />
            <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, paddingTop: 16, paddingBottom: 50, backgroundColor: C.wine }}>
              <Heading center style={{ color: '#fff' }}>{`${match}, ${them.age}`}</Heading><T color="#fff" center>{them.lives}</T>
            </View>
          </View>
          <View style={{ marginTop: -30, borderTopLeftRadius: 32, borderTopRightRadius: 32, backgroundColor: C.bg, paddingHorizontal: 20, paddingTop: 24, paddingBottom: 24 }}>
            <View style={{ borderRadius: 28, backgroundColor: C.blush, padding: 20, gap: 9 }}>
              <T size={17} w="semi">6 things in common</T><T size={13} color={C.muted}>{`Between your profile and ${match}’s`}</T>
              {common.map((line) => <View key={line} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}><Icon name="check" size={16} color={C.crimson} width={2.2} /><T size={14} w="medium">{line}</T></View>)}
            </View>
            {them.facts.map((f) => <Facts key={f.title} title={f.title} rows={f.rows} />)}
            <Section>Interests</Section>
            <Chips items={them.interests} shared={interests} />
            <Sub size={13} center style={{ marginTop: 20 }}>You’ll see this profile once.</Sub>
            <TextButton title="Report this profile" icon="flag" color={C.danger} onPress={() => router.push({ pathname: '/report', params: { from: 'profile' } })} />
          </View>
        </ScrollView>
        <View style={{ position: 'absolute', top: 0, left: 0, right: 0, paddingTop: insets.top + 6, paddingBottom: 8, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: scrolled ? C.bg : 'transparent' }}>
          <RoundButton icon="close" label="Close this profile" onPress={() => setPopup('leave')} />
          <T size={17} w="semi" style={{ flex: 1 }}>{scrolled ? `${match}, ${them.age}` : ''}</T>
          <Countdown background={scrolled ? C.blush : '#fff'} />
        </View>
        <View style={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: Math.max(insets.bottom, 12), backgroundColor: C.bg }}>
          <View style={[{ height: 76, borderRadius: 38, padding: 6, backgroundColor: '#fff', flexDirection: 'row' }, shadow]}>
            <Pressable accessibilityRole="button" accessibilityLabel="Not for me" onPress={() => setPopup('reject')} style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }}><Icon name="close" size={18} width={1.9} /><T size={16} w="semi">Not for me</T></Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel="Interested" onPress={() => { interested(); resetTo(me === 'Hassan' ? '/home' : '/matched'); }} style={{ flex: 1.3, borderRadius: 32, backgroundColor: C.crimson, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 }}><Icon name="heart" color="#fff" fill="#fff" /><T size={16} w="semi" color="#fff">Interested</T></Pressable>
          </View>
        </View>
      </View>
      {popup === 'leave' && (
        <Popup centered>
          <Countdown background={C.blush} />
          <Heading size={24} center style={{ marginTop: 16 }}>Leave this profile?</Heading>
          <Sub center style={{ marginTop: 8 }}>Your time keeps running. If it ends before you decide, it counts as “Not for me”.</Sub>
          <Pair><Pill title="Leave anyway" outlined onPress={() => router.replace('/home')} /><Pill title="Keep reading" onPress={() => setPopup(null)} /></Pair>
        </Popup>
      )}
      {popup === 'reject' && (
        <Popup>
          <Heading size={26}>Not the right match?</Heading>
          <Sub style={{ marginVertical: 10 }}>This profile closes and you won’t see it again. Tell your matchmakers why. Only they will see it.</Sub>
          <Reasons options={['Location', 'Age', 'Not what I’m looking for', 'Other']} value={reason} onChange={setReason} />
          <Pair><Pill title="Back to profile" outlined onPress={() => setPopup(null)} /><Pill title="Close profile" icon="close" color={C.ink} onPress={() => { notForMe(); resetTo('/home'); }} /></Pair>
        </Popup>
      )}
    </View>
  );
}

import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Art, Circles, type ArtName } from '../../src/art';
import { Icon } from '../../src/icons';
import { MAX_STRIKES, TWO_DAYS, useApp, useTimeLeft, type HomeState, type Notice } from '../../src/store';
import { C } from '../../src/theme';
import { Avatar, Countdown, CTA, Heading, Note, Pair, Pill, Popup, Reasons, RoundButton, Screen, Sub, T, TextButton } from '../../src/ui';

const words: Record<HomeState, { title: string; text: string; art: ArtName | null }> = {
  review: { title: 'Your profile\nis being reviewed', text: 'A matchmaker is checking your details and photos. You’ll start getting matches once you’re approved.', art: 'review' },
  waiting: { title: 'We’re looking\nfor your match', text: 'Your matchmakers are looking for someone who fits what you’re hoping for. We’ll notify you as soon as there’s a profile to review.', art: 'search' },
  newProfile: { title: 'Someone new\nis waiting for you', text: 'You can open it once, for 5 minutes.', art: 'envelope' },
  awaiting: { title: 'Waiting for\ntheir answer', text: 'Your profile has been sent to your potential match. You can cancel until they open it.', art: 'envelope' },
  matched: { title: 'You’re a match', text: 'Take it at your own pace.', art: null },
  paused: { title: 'Your profile\nis paused', text: 'Your profile is hidden and you won’t get new matches. An open chat stays open.', art: 'paused' },
  disabled: { title: 'Your profile\nis switched off', text: 'You missed three matches in a row. A matchmaker will review your profile before you get another.', art: 'paused' },
};
const news: Record<Exclude<Notice, 'missed'>, string> = {
  closed: 'Time ran out, so that profile has closed. It counts as “Not for me”, not a strike.',
  unavailable: 'This match is no longer available. Your matchmakers will send you a new one soon.',
  noAnswer: 'They didn’t respond in time, so the match was cancelled. You can ask to be matched again from your past matches.',
  notMatch: 'This wasn’t a match. Your matchmakers will keep looking.',
  ended: 'This match has ended. Your matchmakers will send you someone new.',
};
export default function Home() {
  const { firstName, me, match, home, paused, setPaused, underReview, strikes, notice, clearNotice, deadline, openBy, theyOpened, cancelRequest, demoActions } = useApp();
  const [sheet, setSheet] = useState<'cancel' | 'demo' | null>(null);
  const [reason, setReason] = useState('');
  const hours = Math.ceil(useTimeLeft(openBy, TWO_DAYS) / 3600000);
  const close = () => setSheet(null);
  const { title, art } = words[home];
  const text = home === 'awaiting' && theyOpened ? 'They’ve opened your profile, so a response is on its way. You can’t cancel now.' : words[home].text;
  const underWay = home === 'newProfile' || home === 'awaiting' || home === 'matched';
  const status = underWay && underReview ? 'Your changes are being checked. This match carries on, but you won’t get new ones until you’re approved.'
    : underWay && paused ? 'Your profile is paused. This match carries on, but you won’t get new ones.' : null;
  const update = notice === 'missed' ? `You didn’t open that profile in time, so the match was cancelled. That’s ${strikes} of ${MAX_STRIKES} missed in a row.` : notice && news[notice];
  const running = home === 'newProfile' && deadline !== null;
  return (
    <Screen edges={['top']} popup={sheet === 'cancel' ? (
      <Popup>
        <Heading size={26}>Cancel this match?</Heading>
        <Sub style={{ marginVertical: 10 }}>It isn’t a strike. Tell your matchmakers why if you like; only they will see it.</Sub>
        <Reasons options={['Changed my mind', 'Not the right time', 'Other']} value={reason} onChange={setReason} />
        <Pair><Pill title="Keep waiting" outlined onPress={close} /><Pill title="Cancel match" color={C.danger} onPress={() => { close(); cancelRequest(); }} /></Pair>
      </Popup>
    ) : sheet === 'demo' && (
      <Popup>
        <Heading size={26}>Demo controls</Heading>
        <Sub style={{ marginVertical: 10 }}>Stand in for the matchmakers, the clock or the other person.</Sub>
        {demoActions.length === 0 && <Sub>Nothing to try here. Resume your profile first.</Sub>}
        {demoActions.map((a) => <TextButton key={a.title} title={a.title} color={C.crimson} onPress={() => { close(); a.run(); }} />)}
        <Pair><Pill title="Close" outlined onPress={close} /></Pair>
      </Popup>
    )}>
      <View style={{ flex: 1, paddingHorizontal: 20, paddingTop: 8, gap: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Pressable accessibilityRole="button" accessibilityLabel="Your profile" onPress={() => router.navigate('/you')}><Avatar name={me} /></Pressable>
          <T size={20} w="semi" style={{ flex: 1 }}>{`Salaam, ${firstName}`}</T>
          <RoundButton icon="bell" label="Notifications" dot={home === 'newProfile'} onPress={() => router.push('/notifications')} />
        </View>
        {status && <Note icon="clock">{status}</Note>}
        {update && <Pressable accessibilityRole="button" accessibilityLabel={update} accessibilityHint="Dismisses this message" onPress={clearNotice}><Note icon="close">{update}</Note></Pressable>}
        <View style={{ flex: 1, borderRadius: 36, backgroundColor: C.blush, padding: 24, gap: 10 }}>
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 18, overflow: 'hidden' }}>
            {running && <Countdown />}
            {openBy !== null && !theyOpened && <View style={{ height: 44, borderRadius: 22, paddingHorizontal: 18, justifyContent: 'center', backgroundColor: '#fff' }}><T w="semi">{`${hours} hours left`}</T></View>}
            {art ? <Art name={art} width={status || update ? 150 : 200} /> : <Circles width={220} />}
          </View>
          <Heading size={28} center>{home === 'matched' ? `You and ${match}\nare a match` : title}</Heading>
          <Sub center>{running ? 'Your time is still running.' : text}</Sub>
          {home === 'review' && <Progress />}
          {home === 'newProfile' && <CTA title={running ? 'Back to their profile' : 'Open their profile'} onPress={() => router.push(running ? '/profile' : '/ready')} />}
          {home === 'awaiting' && <CTA title="Cancel match" disabled={theyOpened} onPress={() => { setReason(''); setSheet('cancel'); }} />}
          {home === 'matched' && <CTA title="Open chat" onPress={() => router.push('/chat')} />}
          {home === 'paused' && <CTA title="Resume my profile" onPress={() => setPaused(false)} />}
        </View>
        <View style={{ marginVertical: -12 }}><TextButton title="Demo controls" onPress={() => setSheet('demo')} /></View>
      </View>
    </Screen>
  );
}
function Progress() {
  return (
    <View style={{ flexDirection: 'row', marginTop: 8 }}>{['Submitted', 'In review', 'Approved'].map((name, i) => (
      <View key={name} style={{ flex: 1, alignItems: 'center', gap: 6 }}>
        <View style={{ width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', borderWidth: i === 1 ? 4 : 1.5, borderColor: i === 2 ? C.outline : C.crimson, backgroundColor: i === 0 ? C.crimson : '#fff' }}>{i === 0 && <Icon name="check" size={15} color="#fff" />}</View>
        <T size={13} w="semi">{name}</T>
      </View>
    ))}</View>
  );
}

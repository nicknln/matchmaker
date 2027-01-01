import { router } from 'expo-router';
import { Pressable, View } from 'react-native';
import { Art, Circles, type ArtName } from '../../src/art';
import { Icon } from '../../src/icons';
import { useApp, type HomeState } from '../../src/store';
import { C } from '../../src/theme';
import { Avatar, Countdown, CTA, Heading, Note, RoundButton, Screen, Sub, T } from '../../src/ui';

const words: Record<HomeState, { title: string; text: string; art: ArtName | null }> = {
  review: { title: 'Your profile\nis being reviewed', text: 'A matchmaker is checking your details and photos. We’ll tell you as soon as you’re approved.', art: 'review' },
  waiting: { title: 'We’re looking\nfor your match', text: 'Your matchmakers are looking for someone who fits what you’re hoping for. We’ll notify you as soon as there’s a profile to review.', art: 'search' },
  newProfile: { title: 'Someone new\nis waiting for you', text: 'You can open it once, for 5 minutes.', art: 'envelope' },
  matched: { title: 'You and Hassan\nare a match', text: 'Take it at your own pace.', art: null },
  paused: { title: 'Your profile\nis paused', text: 'Your profile is hidden and you won’t get new matches. An open chat stays open.', art: 'paused' },
};
export default function Home() {
  const { firstName, home, setHome, deadline, changesInReview } = useApp();
  const { title, text, art } = words[home];
  const running = home === 'newProfile' && deadline !== null;
  return (
    <Screen edges={['top']}>
      <View style={{ flex: 1, paddingHorizontal: 20, paddingTop: 8, gap: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Pressable accessibilityRole="button" accessibilityLabel="Your profile" onPress={() => router.navigate('/you')}><Avatar name="Zahra" /></Pressable>
          <T size={20} w="semi" style={{ flex: 1 }}>{`Salaam, ${firstName}`}</T>
          <RoundButton icon="bell" label="Notifications" dot={home === 'newProfile'} onPress={() => router.push('/notifications')} />
        </View>
        {changesInReview && <Note icon="clock">Your changes are with a matchmaker. Your current profile stays live until they’re approved.</Note>}
        <View style={{ flex: 1, borderRadius: 36, backgroundColor: C.blush, padding: 24, gap: 10 }}>
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 18, overflow: 'hidden' }}>
            {running && <Countdown />}
            {home === 'newProfile' && !running && <View style={{ height: 44, borderRadius: 22, paddingHorizontal: 18, justifyContent: 'center', backgroundColor: '#fff' }}><T w="semi">38 hours left</T></View>}
            {art ? <Art name={art} width={changesInReview ? 170 : 220} /> : <Circles width={220} />}
          </View>
          <Heading size={28} center>{title}</Heading>
          <Sub center>{running ? 'Your time is still running.' : text}</Sub>
          {home === 'review' && <Progress />}
          {home === 'newProfile' && <CTA title={running ? 'Back to their profile' : 'Open their profile'} onPress={() => router.push(running ? '/profile' : '/ready')} />}
          {home === 'matched' && <CTA title="Open chat" onPress={() => router.push('/chat')} />}
          {home === 'paused' && <CTA title="Resume my profile" onPress={() => setHome('waiting')} />}
        </View>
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

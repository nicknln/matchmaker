import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import type { EditSection } from '../../src/edit';
import { ageFrom } from '../../src/people';
import { useApp } from '../../src/store';
import { Avatar, CTA, Heading, LinkRow, Note, Page, Pair, Pill, Popup, RoundButton, Rows, Section, Sub } from '../../src/ui';

export default function You() {
  const { firstName, fields, interests, ages, home, me, match, paused, setPaused } = useApp();
  const [pausing, setPausing] = useState(false);
  const edit = (section: EditSection) => () => router.push({ pathname: '/edit/[section]', params: { section } });
  const talking = home === 'matched';
  return (
    <Page edges={['top']} popup={pausing && (
      <Popup>
        <Heading size={26}>Pause your profile?</Heading>
        <Sub style={{ marginTop: 10 }}>{talking ? `You won’t get new matches until you resume. Your chat with ${match} stays open.` : 'Your profile is hidden and you won’t get new matches until you resume.'}</Sub>
        <Pair>
          <Pill title="Not now" outlined onPress={() => setPausing(false)} />
          <Pill title="Pause" onPress={() => { setPausing(false); setPaused(true); router.navigate('/home'); }} />
        </Pair>
      </Popup>
    )}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}><Heading>Your profile</Heading><RoundButton icon="gear" label="Settings" onPress={() => router.push('/settings')} /></View>
      <Pressable accessibilityRole="button" accessibilityLabel="Change your photo" onPress={() => router.push('/photos')} style={{ alignSelf: 'center', marginTop: 14 }}><Avatar name={me} size={118} ring={false} /></Pressable>
      <Heading size={30} center style={{ marginTop: 8 }}>{[firstName, ageFrom(fields['Date of birth'])].filter(Boolean).join(', ')}</Heading>
      <Sub center style={{ marginBottom: 14 }}>{[fields.City, fields.Profession?.toLowerCase()].filter(Boolean).join(', ')}</Sub>
      <CTA title="See what matches see" icon="eye" onPress={() => router.push('/preview')} />
      <Section>Your details</Section>
      <Rows>{[
        <LinkRow key="b" title="Basic info" detail="Name, height, ethnicity" onPress={edit('basic')} />,
        <LinkRow key="l" title="Where you live" detail="Location and visa" onPress={edit('location')} />,
        <LinkRow key="e" title="Education and career" detail={fields['Education level'] ?? ''} onPress={edit('education')} />,
        <LinkRow key="f" title="Family" detail="Marital status and children" onPress={edit('family')} />,
        <LinkRow key="i" title="Interests" detail={interests.join(', ')} onPress={edit('interests')} />,
        <LinkRow key="p" title="Photos" detail="Tap to change" onPress={() => router.push('/photos')} />,
      ]}</Rows>
      <Note icon="clock" style={{ marginTop: 10 }}>Changing your details or photos puts your profile under review. You won’t get new matches until a matchmaker approves it.</Note>
      <Section>Matching</Section>
      <Rows>{[
        <LinkRow key="w" title="Who you’re hoping to meet" detail={`Ages ${ages[0]} to ${ages[1]}`} onPress={() => router.push('/prefs')} />,
        <LinkRow key="p" title={paused ? 'Resume my profile' : 'Pause my profile'} detail="Stop new matches. A chat stays open." onPress={() => (paused ? setPaused(false) : setPausing(true))} />,
      ]}</Rows>
    </Page>
  );
}

import { router } from 'expo-router';
import { View } from 'react-native';
import { Icon } from '../src/icons';
import { goBack, resetTo } from '../src/nav';
import { useApp } from '../src/store';
import { C } from '../src/theme';
import { Heading, LinkRow, Page, Rows, RowText, Section, TextButton } from '../src/ui';

export default function Settings() {
  const { phone, signOut } = useApp();
  return (
    <Page back={goBack}>
      <Heading>Settings</Heading>
      <Section>Account</Section>
      <Rows>{[
        <View key="p" style={{ flexDirection: 'row', alignItems: 'center', gap: 16, paddingVertical: 14 }}><RowText title="Phone number" detail={`${phone} · Can’t be changed`} /><Icon name="lock" size={18} /></View>,
        <LinkRow key="s" title="Subscription" detail="24 days free, then £3 a month" onPress={() => router.push('/subscription')} />,
        <LinkRow key="n" title="Notifications" detail="Push and email" onPress={() => router.push('/notification-settings')} />,
      ]}</Rows>
      <Section>Help</Section>
      <Rows>{[
        <LinkRow key="c" title="Chat with your matchmakers" detail="Questions and problems" onPress={() => resetTo('/support')} />,
        <LinkRow key="f" title="Send feedback" detail="Bugs and suggestions" onPress={() => router.push('/feedback')} />,
        <LinkRow key="t" title="Terms and privacy" detail="How we use your data" onPress={() => router.push('/terms')} />,
      ]}</Rows>
      <View style={{ height: 12 }} />
      <TextButton title="Sign out" icon="out" onPress={() => { signOut(); resetTo('/welcome'); }} />
      <TextButton title="Delete account" icon="bin" color={C.danger} onPress={() => router.push('/delete')} />
    </Page>
  );
}

import { Switch, View } from 'react-native';
import { Icon } from '../src/icons';
import { goBack } from '../src/nav';
import { useApp } from '../src/store';
import { C } from '../src/theme';
import { Heading, Page, Rows, RowText, Section } from '../src/ui';

const push: [string, string][] = [['New profile', 'When someone is waiting for you'], ['Time running out', 'Before your 48 hours end'], ['Chat messages', 'When your match writes to you'], ['Your matchmakers', 'Replies and updates']];
function Toggle({ name, detail }: { name: string; detail: string }) {
  const { switches, setSwitches } = useApp();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16, paddingVertical: 13 }}>
      <RowText title={name} detail={detail} />
      <Switch accessibilityLabel={name} value={switches[name] ?? false} onValueChange={(on) => setSwitches({ ...switches, [name]: on })} trackColor={{ true: C.crimson, false: C.off }} thumbColor="#fff" ios_backgroundColor={C.off} />
    </View>
  );
}
export default function NotificationSettings() {
  return (
    <Page back={goBack}>
      <Heading>Notifications</Heading>
      <Section>Push</Section>
      <Rows>{push.map(([name, detail]) => <Toggle key={name} name={name} detail={detail} />)}</Rows>
      <Section>Email</Section>
      <Rows>{[
        <View key="a" style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 14 }}><RowText title="Account and payments" detail="Always on" /><Icon name="lock" size={18} /></View>,
        <Toggle key="t" name="Tips and news" detail="Now and then" />,
      ]}</Rows>
    </Page>
  );
}

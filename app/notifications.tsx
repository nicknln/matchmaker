import { View } from 'react-native';
import { goBack } from '../src/nav';
import { Heading, Page, Rows, RowText } from '../src/ui';

const items: [string, string][] = [['A new profile is waiting', 'You have 2 days to open it. Today, 09:12'], ['Your profile was approved', 'Matchmakers checked your details. 20 Dec'], ['Welcome', 'Your first month is free. 18 Dec']];
export default function Notifications() {
  return <Page back={goBack}><Heading style={{ marginBottom: 20 }}>Notifications</Heading><Rows>{items.map(([title, detail]) => <View key={title} style={{ paddingVertical: 16 }}><RowText title={title} detail={detail} /></View>)}</Rows></Page>;
}

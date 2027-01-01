import { View } from 'react-native';
import { goBack } from '../src/nav';
import { useApp } from '../src/store';
import { Avatar, Chips, Facts, Heading, Page, Section } from '../src/ui';

export default function Preview() {
  const { firstName, fields: f, interests } = useApp();
  return (
    <Page back={goBack}>
      <Heading size={30}>What matches see</Heading>
      <View style={{ alignItems: 'center', marginTop: 16 }}><Avatar name="Zahra" size={200} ring={false} /></View>
      <Heading center style={{ marginTop: 10 }}>{`${firstName}, 28`}</Heading>
      <Facts title="Basics" rows={[['Height', f.Height], ['Ethnicity', f.Ethnicity], ['Ethnicity detail', f['Ethnicity detail (optional)']], ['Wears hijab', f['Wears hijab']]]} />
      <Facts title="Where you live" rows={[['Lives in', f.City], ['Also based in', f['Also based in (optional)']], ['Visa status', f['Visa status']], ['Willing to relocate', f['Willing to relocate']]]} />
      <Facts title="Education and career" rows={[['Education', f['Education level']], ['Profession', f.Profession], ['Employment', f['Employment status']]]} />
      <Facts title="Family" rows={[['Marital status', f['Marital status']], ['Has children', f['Have children']], ['Open to living with in-laws', f['Open to living with in-laws']]]} />
      <Section>Interests</Section>
      <Chips items={interests} />
    </Page>
  );
}

import { View } from 'react-native';
import { goBack } from '../src/nav';
import { ageFrom } from '../src/people';
import { useApp } from '../src/store';
import { Avatar, Chips, Facts, Heading, Page, Section } from '../src/ui';

export default function Preview() {
  const { firstName, fields: f, interests, me } = useApp();
  return (
    <Page back={goBack}>
      <Heading size={30}>What matches see</Heading>
      <View style={{ alignItems: 'center', marginTop: 16 }}><Avatar name={me} size={200} ring={false} /></View>
      <Heading center style={{ marginTop: 10 }}>{[firstName, ageFrom(f['Date of birth'])].filter(Boolean).join(', ')}</Heading>
      <Facts title="Basics" rows={[['Height', f.Height], ['Ethnicity', f.Ethnicity], ['Ethnicity detail', f['Ethnicity detail (optional)']], ...(me === 'Zahra' ? [['Wears hijab', f['Wears hijab']] as [string, string]] : [])]} />
      <Facts title="Where you live" rows={[['Lives in', f.City], ['Also based in', f['Also based in (optional)']], ['Visa status', f['Visa status']], ['Willing to relocate', f['Willing to relocate']]]} />
      <Facts title="Education and career" rows={[['Education', f['Education level']], ['Profession', f.Profession], ['Employment', f['Employment status']]]} />
      <Facts title="Family" rows={[['Marital status', f['Marital status']], ['Has children', f['Have children']], ['Open to living with in-laws', f['Open to living with in-laws']]]} />
      <Section>Interests</Section>
      <Chips items={interests} />
    </Page>
  );
}

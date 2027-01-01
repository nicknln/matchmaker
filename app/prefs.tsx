import { goBack } from '../src/nav';
import { Questions } from '../src/questions';
import { CTA, Heading, Page, Sub } from '../src/ui';

export default function Prefs() {
  return (
    <Page back={goBack} footer={<CTA title="Save preferences" onPress={goBack} />}>
      <Heading size={30}>Who you’re hoping to meet</Heading>
      <Sub style={{ marginTop: 6, marginBottom: 16 }}>Only used for matching. Never shown to anyone.</Sub>
      <Questions group="prefs1" /><Questions group="prefs2" /><Questions group="prefs3" />
    </Page>
  );
}

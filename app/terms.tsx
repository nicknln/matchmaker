import { goBack } from '../src/nav';
import { Heading, Note, Page } from '../src/ui';

export default function Terms() {
  return <Page back={goBack}><Heading size={30}>Terms and privacy</Heading><Note icon="flag" style={{ marginTop: 16 }}>Placeholder. The real terms and privacy notice still need to be written.</Note></Page>;
}

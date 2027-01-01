import { useState, type ReactNode } from 'react';
import { goBack, resetTo } from './nav';
import type { Group } from './questions';
import { useApp } from './store';
import { CTA, Heading, Note, Page, Pair, Pill, Popup, Sub } from './ui';

export type EditSection = 'basic' | 'location' | 'education' | 'family' | 'interests';
export const sections: Record<EditSection, { title: string; groups: Group[] }> = {
  basic: { title: 'Basic info', groups: ['name', 'age', 'background'] },
  location: { title: 'Where you live', groups: ['location', 'visa'] },
  education: { title: 'Education and career', groups: ['education'] },
  family: { title: 'Family', groups: ['family'] },
  interests: { title: 'Interests', groups: ['interests'] },
};
/** A page whose changes go to a matchmaker before they go live. */
export function ReviewPage({ title, children }: { title: string; children: ReactNode }) {
  const { setChangesInReview } = useApp();
  const [confirming, setConfirming] = useState(false);
  return (
    <Page back={goBack} footer={<CTA title="Save changes" onPress={() => setConfirming(true)} />} popup={confirming && (
      <Popup>
        <Heading size={26}>Send your changes for review?</Heading>
        <Sub style={{ marginTop: 10 }}>A matchmaker will check them. Until they’re approved, your current profile stays live.</Sub>
        <Pair><Pill title="Not now" outlined onPress={() => setConfirming(false)} /><Pill title="Send for review" onPress={() => { setChangesInReview(true); resetTo('/home'); }} /></Pair>
      </Popup>
    )}>
      <Heading size={30}>{title}</Heading>
      <Note icon="clock" style={{ marginVertical: 14 }}>Saving sends your profile to a matchmaker for a quick check. It stays live until they approve.</Note>
      {children}
    </Page>
  );
}

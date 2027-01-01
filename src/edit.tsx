import { useEffect, useRef, useState } from 'react';
import { goBack, resetTo } from './nav';
import { Questions, useAllComplete, type Group } from './questions';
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
export function ReviewPage({ title, groups, intro }: { title: string; groups: Group[]; intro?: string }) {
  const { submitEdit, snapshot } = useApp();
  const complete = useAllComplete(groups);
  const sent = useRef(false);
  // Leaving without sending puts everything back, so nothing changes without a review.
  const undo = useRef(snapshot());
  useEffect(() => { const restore = undo.current; return () => { if (!sent.current) restore(); }; }, []);
  const [confirming, setConfirming] = useState(false);
  return (
    <Page back={goBack} footer={<CTA title="Save changes" disabled={!complete} onPress={() => setConfirming(true)} />} popup={confirming && (
      <Popup>
        <Heading size={26}>Send your changes for review?</Heading>
        <Sub style={{ marginTop: 10 }}>Your whole profile goes back under review. You won’t get new matches until a matchmaker approves it. A match you already have carries on.</Sub>
        <Pair><Pill title="Not now" outlined onPress={() => setConfirming(false)} /><Pill title="Send for review" onPress={() => { sent.current = true; submitEdit(); resetTo('/home'); }} /></Pair>
      </Popup>
    )}>
      <Heading size={30}>{title}</Heading>
      <Note icon="clock" style={{ marginVertical: 14 }}>Saving sends your profile to a matchmaker. You won’t get new matches until they approve it.</Note>
      {intro && <Sub style={{ marginBottom: 16 }}>{intro}</Sub>}
      {groups.map((g) => <Questions key={g} group={g} />)}
    </Page>
  );
}

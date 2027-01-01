import { useLocalSearchParams } from 'expo-router';
import { ReviewPage, sections, type EditSection } from '../../src/edit';

const isSection = (value: string): value is EditSection => value in sections;
export default function Edit() {
  const params = useLocalSearchParams<{ section: string }>();
  const { title, groups } = sections[isSection(params.section) ? params.section : 'basic'];
  return <ReviewPage title={title} groups={groups} />;
}

import { useLocalSearchParams } from 'expo-router';
import { ReviewPage, sections, type EditSection } from '../../src/edit';
import { Questions } from '../../src/questions';

const isSection = (value: string): value is EditSection => value in sections;
export default function Edit() {
  const params = useLocalSearchParams<{ section: string }>();
  const { title, groups } = sections[isSection(params.section) ? params.section : 'basic'];
  return <ReviewPage title={title}>{groups.map((g) => <Questions key={g} group={g} />)}</ReviewPage>;
}

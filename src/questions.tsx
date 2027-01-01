import Slider from '@react-native-community/slider';
import { useState } from 'react';
import { Image, Pressable, View } from 'react-native';
import { Icon } from './icons';
import { useApp } from './store';
import { C } from './theme';
import { Choice, FieldBox, Input, Note, Pill, RoundButton, Seg, T, people } from './ui';

type Question = { kind: 'text'; label: string } | { kind: 'seg' | 'pick'; label: string; options: string[] };
const text = (label: string): Question => ({ kind: 'text', label });
const seg = (label: string, options: string[] = ['Yes', 'No']): Question => ({ kind: 'seg', label, options });
const pick = (label: string, options: string[]): Question => ({ kind: 'pick', label, options });

export type Group = 'name' | 'age' | 'background' | 'location' | 'visa' | 'education' | 'family' | 'photos' | 'interests' | 'prefs1' | 'prefs2' | 'prefs3';
const questions: Record<Group, Question[]> = {
  name: [text('Full name'), seg('Gender', ['Woman', 'Man'])],
  age: [text('Date of birth'), text('Height')],
  background: [pick('Ethnicity', ['Pakistani', 'Indian', 'Bangladeshi', 'Iraqi', 'Iranian', 'Lebanese', 'Other']), text('Ethnicity detail (optional)'), seg('Wears hijab')],
  location: [pick('Country', ['United Kingdom', 'Ireland', 'Canada', 'United States']), text('City'), text('Also based in (optional)')],
  visa: [pick('Visa status', ['British citizen', 'Settled', 'Work visa', 'Student visa']), text('Visa detail (optional)'), seg('Willing to relocate')],
  education: [pick('Education level', ['A levels', 'Bachelor’s degree', 'Master’s degree', 'Doctorate']), text('Education detail (optional)'), text('Profession'), pick('Employment status', ['Employed full-time', 'Employed part-time', 'Self-employed', 'Student'])],
  family: [seg('Marital status', ['Single', 'Divorced']), seg('Have children'), seg('Open to living with in-laws')],
  photos: [],
  interests: [],
  prefs1: [seg('Partner willing to relocate', ['Yes', 'No', 'Either']), seg('Open to divorced')],
  prefs2: [seg('Fine with children'), seg('Live with in-laws'), seg('Partner’s height', ['Shorter than me', 'Taller than me', 'No preference'])],
  prefs3: [pick('Minimum education', ['Any', 'Bachelor’s degree', 'Master’s degree']), pick('Partner’s ethnicity', ['Any', 'Same as mine'])],
};
export const steps: { group: Group; title: string; sub: string }[] = [
  { group: 'name', title: 'What’s your name?', sub: 'Matches only see your first name.' },
  { group: 'age', title: 'Age and height', sub: 'Matches see your age, not your birth date.' },
  { group: 'background', title: 'Your background', sub: 'Shown to your matches.' },
  { group: 'location', title: 'Where you live', sub: 'Helps matchmakers find someone nearby.' },
  { group: 'visa', title: 'Visa and moving', sub: 'Shown to your matches.' },
  { group: 'education', title: 'Education and career', sub: 'Shown to your matches.' },
  { group: 'family', title: 'Family', sub: 'Shown to your matches.' },
  { group: 'photos', title: 'Add your photos', sub: 'At least one, up to three. Clear, recent and just you.' },
  { group: 'interests', title: 'Your interests', sub: 'Add up to 8 things you enjoy. Matches see these.' },
  { group: 'prefs1', title: 'Who you’re hoping to meet', sub: 'Only used for matching. Never shown to anyone.' },
  { group: 'prefs2', title: 'A few more things', sub: 'Only used for matching. Never shown to anyone.' },
  { group: 'prefs3', title: 'Education and background', sub: 'Only used for matching. Never shown to anyone.' },
];
export function useComplete(group: Group): boolean {
  const { fields, photos, interests } = useApp();
  if (group === 'photos') return photos > 0;
  if (group === 'interests') return interests.length > 0;
  return questions[group].every((q) => q.label.includes('(optional)') || !!fields[q.label]?.trim());
}

export function Questions({ group }: { group: Group }) {
  const { fields, setField } = useApp();
  if (group === 'photos') return <Photos />;
  if (group === 'interests') return <Interests />;
  return (
    <>
      {group === 'prefs1' && <Ages />}
      {questions[group].map((q) => {
        const value = fields[q.label] ?? '';
        const onChange = (v: string) => setField(q.label, v);
        if (q.kind === 'text') return <Input key={q.label} label={q.label} value={value} onChangeText={onChange} />;
        const Control = q.kind === 'seg' ? Seg : Choice;
        return <Control key={q.label} label={q.label} options={q.options} value={value} onChange={onChange} />;
      })}
    </>
  );
}
function Ages() {
  const { ages: [low, high], setAges } = useApp();
  const look = { minimumValue: 18, maximumValue: 99, step: 1, minimumTrackTintColor: C.crimson, maximumTrackTintColor: C.off, thumbTintColor: C.crimson };
  return (
    <FieldBox label="Age range">
      <T size={22} w="medium">{`${low} to ${high}`}</T>
      <Slider {...look} accessibilityLabel="Minimum age" value={low} onValueChange={(v: number) => setAges([Math.min(v, high), high])} />
      <Slider {...look} accessibilityLabel="Maximum age" value={high} onValueChange={(v: number) => setAges([low, Math.max(v, low)])} />
    </FieldBox>
  );
}
function Photos() {
  const { photos, setPhotos } = useApp();
  return (
    <>
      <View style={{ flexDirection: 'row', gap: 10 }}>{[0, 1, 2].map((i) => {
        const has = i < photos;
        return (
          <View key={i} accessible accessibilityLabel={has ? `Photo ${i + 1}` : 'Empty photo slot'} style={{ flex: 1, aspectRatio: 0.75, borderRadius: 22, overflow: 'hidden', alignItems: 'center', justifyContent: 'center', backgroundColor: has ? C.rose : 'transparent', borderWidth: has ? 0 : 1.5, borderStyle: 'dashed', borderColor: C.outline }}>
            {has && i === 0 ? <Image source={people.Zahra} style={{ width: '100%', height: '100%' }} resizeMode="cover" /> : <Icon name={has ? 'person' : 'plus'} size={has ? 36 : 28} color={has ? C.ink : C.muted} />}
            {has && <View style={{ position: 'absolute', left: 8, top: 8, backgroundColor: '#fff', borderRadius: 12, paddingHorizontal: 9, paddingVertical: 2 }}><T size={13} w="semi">{i === 0 ? 'Main' : String(i + 1)}</T></View>}
          </View>
        );
      })}</View>
      <View style={{ flexDirection: 'row', gap: 10, marginVertical: 16 }}>
        <Pill title="Add demo photo" icon="camera" outlined onPress={() => setPhotos(Math.min(3, photos + 1))} />
        <Pill title="Remove last" outlined onPress={() => setPhotos(Math.max(0, photos - 1))} />
      </View>
      <Note>Matches see your photos once, for five minutes. A matchmaker checks every photo before it goes live.</Note>
    </>
  );
}
function Interests() {
  const { interests, setInterests } = useApp();
  const [value, setValue] = useState('');
  const add = () => {
    const tag = value.trim();
    if (tag && interests.length < 8 && !interests.includes(tag)) setInterests([...interests, tag]);
    setValue('');
  };
  return (
    <>
      <FieldBox label={`Your interests  ${interests.length} of 8`}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingVertical: 6, minHeight: 50 }}>{interests.map((tag) => (
          <Pressable key={tag} accessibilityRole="button" accessibilityLabel={`Remove ${tag}`} onPress={() => setInterests(interests.filter((x) => x !== tag))}>
            <View style={{ minHeight: 38, borderRadius: 19, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: C.crimson }}><T size={14} w="medium" color="#fff">{tag}</T><Icon name="close" size={14} color="#fff" /></View>
          </Pressable>
        ))}</View>
      </FieldBox>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <View style={{ flex: 1 }}><Input label="Add your own" value={value} onChangeText={setValue} placeholder="e.g. Hiking" returnKeyType="done" onSubmitEditing={add} /></View>
        <View style={{ paddingTop: 6 }}><RoundButton icon="plus" label="Add interest" filled onPress={add} /></View>
      </View>
    </>
  );
}

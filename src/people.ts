// Dummy data: the two demo members. Each is the other's match.
export type Person = 'Zahra' | 'Hassan';
export type Profile = { age: number; lives: string; facts: { title: string; rows: [string, string][] }[]; interests: string[] };

export const profiles: Record<Person, Profile> = {
  Hassan: {
    age: 31, lives: 'London, also based in Birmingham', interests: ['Football', 'Walking', 'Volunteering', 'Cooking'],
    facts: [
      { title: 'Basics', rows: [['Height', '5′11″'], ['Ethnicity', 'Iraqi'], ['Ethnicity detail', 'Born in Najaf, raised in London']] },
      { title: 'Where they live', rows: [['Lives in', 'London'], ['Also based in', 'Birmingham'], ['Visa status', 'British citizen'], ['Willing to relocate', 'Yes']] },
      { title: 'Education and career', rows: [['Education', 'Master’s degree'], ['Education detail', 'MSc Computer Science'], ['Profession', 'Software engineer'], ['Employment', 'Employed full-time']] },
      { title: 'Family', rows: [['Marital status', 'Single'], ['Has children', 'No'], ['Open to living with in-laws', 'Yes']] },
    ],
  },
  Zahra: {
    age: 28, lives: 'London, also based in Birmingham', interests: ['Reading', 'Baking', 'Walking'],
    facts: [
      { title: 'Basics', rows: [['Height', '5′4″'], ['Ethnicity', 'Pakistani'], ['Ethnicity detail', 'Born in Karachi, raised in London'], ['Wears hijab', 'Yes']] },
      { title: 'Where they live', rows: [['Lives in', 'London'], ['Also based in', 'Birmingham'], ['Visa status', 'British citizen'], ['Willing to relocate', 'Yes']] },
      { title: 'Education and career', rows: [['Education', 'Master’s degree'], ['Education detail', 'MA Education'], ['Profession', 'Primary school teacher'], ['Employment', 'Employed full-time']] },
      { title: 'Family', rows: [['Marital status', 'Single'], ['Has children', 'No'], ['Open to living with in-laws', 'Yes']] },
    ],
  },
};

const shared: Record<string, string> = {
  Country: 'United Kingdom', City: 'London', 'Also based in (optional)': 'Birmingham',
  'Visa status': 'British citizen', 'Visa detail (optional)': '', 'Willing to relocate': 'Yes',
  'Education level': 'Master’s degree', 'Employment status': 'Employed full-time',
  'Marital status': 'Single', 'Have children': 'No', 'Open to living with in-laws': 'Yes',
  'Partner willing to relocate': 'Yes', 'Open to divorced': 'Yes', 'Fine with children': 'No',
  'Live with in-laws': 'Yes', 'Minimum education': 'Bachelor’s degree', 'Partner’s ethnicity': 'Any',
};
export const demoFields: Record<Person, Record<string, string>> = {
  Zahra: {
    ...shared, 'Full name': 'Zahra Hussain', Gender: 'Woman', 'Date of birth': '14 / 03 / 1998', Height: '5′4″',
    Ethnicity: 'Pakistani', 'Ethnicity detail (optional)': 'Born in Karachi, raised in London', 'Wears hijab': 'Yes',
    'Education detail (optional)': 'MA Education', Profession: 'Primary school teacher', 'Partner’s height': 'Taller than me',
  },
  Hassan: {
    ...shared, 'Full name': 'Hassan Ali', Gender: 'Man', 'Date of birth': '02 / 09 / 1995', Height: '5′11″',
    Ethnicity: 'Iraqi', 'Ethnicity detail (optional)': 'Born in Najaf, raised in London', 'Partner wears hijab': 'No preference',
    'Education detail (optional)': 'MSc Computer Science', Profession: 'Software engineer', 'Partner’s height': 'No preference',
  },
};

/** Age from a day / month / year date of birth, or null if it isn't a real date. */
export function ageFrom(dob: string | undefined): number | null {
  const [day, month, year] = (dob?.match(/\d+/g) ?? []).map(Number);
  const born = new Date(year, month - 1, day);
  if (!(year > 1900) || born.getMonth() !== month - 1 || born.getDate() !== day) return null;
  const now = new Date();
  const hadBirthday = now.getMonth() > born.getMonth() || (now.getMonth() === born.getMonth() && now.getDate() >= born.getDate());
  return now.getFullYear() - year - (hadBirthday ? 0 : 1);
}

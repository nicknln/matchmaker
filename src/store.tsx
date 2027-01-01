import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

export type HomeState = 'review' | 'waiting' | 'newProfile' | 'matched' | 'paused';
export type Message = { id: number; text: string; mine: boolean; time: string; seen?: boolean };
export type PastMatch = { id: string; name: string; detail: string; long: string };
export type Fields = Record<string, string>;

// Dummy data ---------------------------------------------------------------
const demoFields: Fields = {
  'Full name': 'Zahra Hussain', Gender: 'Woman', 'Date of birth': '14 / 03 / 1998', Height: '5′4″',
  Ethnicity: 'Pakistani', 'Ethnicity detail (optional)': 'Born in Karachi, raised in London', 'Wears hijab': 'Yes',
  Country: 'United Kingdom', City: 'London', 'Also based in (optional)': 'Birmingham',
  'Visa status': 'British citizen', 'Visa detail (optional)': '', 'Willing to relocate': 'Yes',
  'Education level': 'Master’s degree', 'Education detail (optional)': 'MA Education',
  Profession: 'Primary school teacher', 'Employment status': 'Employed full-time',
  'Marital status': 'Single', 'Have children': 'No', 'Open to living with in-laws': 'Yes',
  'Partner willing to relocate': 'Yes', 'Open to divorced': 'Yes', 'Fine with children': 'No',
  'Live with in-laws': 'Yes', 'Partner’s height': 'Taller than me',
  'Minimum education': 'Bachelor’s degree', 'Partner’s ethnicity': 'Any',
};
const startingPast: PastMatch[] = [
  { id: 'A', name: 'A****', detail: 'Cancelled · 19 Dec', long: 'Cancelled · 19 December' },
  { id: 'M', name: 'M*****', detail: 'Ended · 11 Dec', long: 'Ended · 11 December' },
  { id: 'S', name: 'S****', detail: 'Not a match · 2 Dec', long: 'Not a match · 2 December' },
  { id: 'D', name: 'Deleted member', detail: 'Ended · 20 Nov', long: 'Ended · 20 November' },
];
const replies: string[] = [
  'Walaikum salaam Zahra, I’m well, thank you. How has your week been?',
  'That sounds lovely. I run the majlis for the under-16s, so chaos, honestly, but the best kind.',
  'I’d like that. What do you enjoy most about teaching?',
  'Good question. Let me think about it and come back to you.',
];
export const FIVE_MINUTES = 5 * 60 * 1000;

let nextId = 1;
const message = (text: string, mine: boolean): Message => ({
  id: nextId++, text, mine, time: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
});

export function looksLikeContact(text: string): boolean {
  return text.replace(/\D/g, '').length >= 7 || /@|instagram|whatsapp|snapchat/i.test(text);
}

function useAppState() {
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [fields, setFields] = useState<Fields>({});
  const [interests, setInterests] = useState<string[]>([]);
  const [ages, setAges] = useState<[number, number]>([28, 36]);
  const [photos, setPhotos] = useState(0);
  const [home, setHome] = useState<HomeState>('review');
  const [changesInReview, setChangesInReview] = useState(false);
  const [deadline, setDeadline] = useState<number | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState('');
  const [typing, setTyping] = useState(false);
  const [support, setSupport] = useState<Message[]>(() => [message('Salaam Zahra. I’m here if you have a question or want to tell us something.', false)]);
  const [past, setPast] = useState<PastMatch[]>(startingPast);
  const [asked, setAsked] = useState<string[]>([]);
  const [switches, setSwitches] = useState<Record<string, boolean>>({
    'New profile': true, 'Time running out': true, 'Chat messages': true, 'Your matchmakers': true, 'Tips and news': false,
  });

  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const replyIndex = useRef(0);
  const clearTimers = useCallback(() => { timers.current.forEach(clearTimeout); timers.current = []; }, []);
  const later = (ms: number, work: () => void) => { timers.current.push(setTimeout(work, ms)); };
  useEffect(() => clearTimers, [clearTimers]);

  const setField = (key: string, value: string) => setFields((f) => ({ ...f, [key]: value }));
  const loadDemo = () => {
    setFields(demoFields);
    setInterests(['Reading', 'Baking', 'Walking']);
    setPhotos(2);
    setPhone((p) => p || '+44 7700 900123');
  };
  const submitProfile = () => {
    setHome('review');
    later(5000, () => setHome((h) => (h === 'review' ? 'waiting' : h)));
    later(10000, () => setHome((h) => (h === 'waiting' ? 'newProfile' : h)));
  };
  const stopChat = () => { clearTimers(); setTyping(false); setMessages([]); setDraft(''); };
  const openProfile = () => setDeadline((d) => d ?? Date.now() + FIVE_MINUTES);
  const interested = () => { stopChat(); replyIndex.current = 0; setDeadline(null); setHome('matched'); };
  const notForMe = () => { setDeadline(null); setHome('waiting'); };
  const endMatch = () => {
    if (home !== 'matched') return;
    stopChat();
    setPast((p) => [{ id: 'H', name: 'H*****', detail: 'Ended · Today', long: 'Ended · Today' }, ...p.filter((x) => x.id !== 'H')]);
    setHome('waiting');
  };
  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setDraft('');
    setMessages((m) => [...m, message(text, true)]);
    later(1000, () => { setMessages((m) => m.map((x) => (x.mine ? { ...x, seen: true } : x))); setTyping(true); });
    later(3000, () => {
      setTyping(false);
      const reply = message(replies[replyIndex.current++ % replies.length], false);
      setMessages((m) => [...m, reply]);
    });
  };
  const sendSupport = (text: string) => {
    setSupport((m) => [...m, message(text, true)]);
    later(2000, () => setSupport((m) => [...m, message('Thank you for asking. I’ll check with the team and come back to you today.', false)]));
  };
  const signOut = () => { clearTimers(); setTyping(false); setCode(''); };
  const deleteAccount = () => {
    stopChat();
    setPhone(''); setCode(''); setFields({}); setInterests([]); setPhotos(0); setAges([28, 36]);
    setDeadline(null); setHome('review'); setChangesInReview(false); setPast(startingPast); setAsked([]);
  };

  return {
    phone, setPhone, code, setCode, fields, setField, interests, setInterests, ages, setAges, photos, setPhotos,
    home, setHome, changesInReview, setChangesInReview, deadline, messages, draft, setDraft, typing, support,
    past, asked, setAsked, switches, setSwitches, firstName: (fields['Full name'] ?? '').trim().split(' ')[0] || 'there',
    loadDemo, submitProfile, openProfile, interested, notForMe, endMatch, send, sendSupport, signOut, deleteAccount,
  };
}

type AppState = ReturnType<typeof useAppState>;
const Ctx = createContext<AppState | null>(null);
export function AppProvider({ children }: { children: ReactNode }) {
  return <Ctx.Provider value={useAppState()}>{children}</Ctx.Provider>;
}
export function useApp(): AppState {
  const value = useContext(Ctx);
  if (!value) throw new Error('useApp must be used inside AppProvider');
  return value;
}

/** Milliseconds left on a deadline, updated every half second. */
export function useTimeLeft(deadline: number | null): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (deadline === null) return undefined;
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(t);
  }, [deadline]);
  return deadline === null ? FIVE_MINUTES : Math.min(FIVE_MINUTES, Math.max(0, deadline - now));
}

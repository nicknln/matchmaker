import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { demoFields, type Person } from './people';

/** Where the current match has got to. The man is always asked first, so only he ever waits for an answer. */
type Stage = 'none' | 'newProfile' | 'awaiting' | 'matched';
export type HomeState = Exclude<Stage, 'none'> | 'review' | 'waiting' | 'paused' | 'disabled';
/** Something that happened to a match while the person was elsewhere. */
export type Notice = 'closed' | 'missed' | 'unavailable' | 'noAnswer' | 'notMatch' | 'ended';
export type Message = { id: number; text: string; mine: boolean; time: string; seen?: boolean };
export type PastMatch = { id: string; letter: string; name: string; detail: string; long: string; reported?: boolean };
export type Fields = Record<string, string>;

// Dummy data ---------------------------------------------------------------
const startingPast: PastMatch[] = [
  { id: 'past-a', letter: 'A', name: 'A****', detail: 'Cancelled · 19 Dec', long: 'Cancelled · 19 December' },
  { id: 'past-m', letter: 'M', name: 'M****', detail: 'Ended · 11 Dec', long: 'Ended · 11 December' },
  { id: 'past-s', letter: 'S', name: 'S****', detail: 'Not a match · 2 Dec', long: 'Not a match · 2 December' },
  { id: 'past-deleted', letter: '', name: 'Deleted member', detail: 'Ended · 20 Nov', long: 'Ended · 20 November' },
];
const replies: string[] = [
  'Walaikum salaam, I’m well, thank you. How has your week been?',
  'That sounds lovely. Mine was busy, but the best kind of busy.',
  'I’d like that. What do you enjoy most about your work?',
  'Good question. Let me think about it and come back to you.',
];
const startingSwitches: Record<string, boolean> = {
  'New profile': true, 'Time running out': true, 'Chat messages': true, 'Your matchmakers': true, 'Tips and news': false,
};
export const FIVE_MINUTES = 5 * 60 * 1000;
export const TWO_DAYS = 48 * 60 * 60 * 1000;
export const MAX_STRIKES = 3;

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
  const [verified, setVerified] = useState(false);
  const [underReview, setUnderReview] = useState(false);
  const [paused, setPaused] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [strikes, setStrikes] = useState(0);
  const [stage, setStage] = useState<Stage>('none');
  const [notice, setNotice] = useState<Notice | null>(null);
  const [introduced, setIntroduced] = useState(false);
  /** When the current 2-day deadline ends: mine to open a profile, or theirs to open mine. */
  const [openBy, setOpenBy] = useState<number | null>(null);
  /** When my 5-minute view ends. */
  const [deadline, setDeadline] = useState<number | null>(null);
  const [theyOpened, setTheyOpened] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState('');
  const [typing, setTyping] = useState(false);
  const [support, setSupport] = useState<Message[]>(() => [message('Salaam. I’m here if you have a question or want to tell us something.', false)]);
  const [past, setPast] = useState<PastMatch[]>(startingPast);
  const [asked, setAsked] = useState<string[]>([]);
  const [switches, setSwitches] = useState(startingSwitches);

  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const replyIndex = useRef(0);
  const clearTimers = useCallback(() => { timers.current.forEach(clearTimeout); timers.current = []; }, []);
  const later = (ms: number, work: () => void) => { timers.current.push(setTimeout(work, ms)); };
  useEffect(() => clearTimers, [clearTimers]);

  const setField = (key: string, value: string) => setFields((f) => ({ ...f, [key]: value }));
  const me: Person = fields.Gender === 'Man' ? 'Hassan' : 'Zahra';
  const match: Person = me === 'Hassan' ? 'Zahra' : 'Hassan';
  // A match already under way carries on. Otherwise nothing new arrives until the profile is approved and active.
  const home: HomeState = stage !== 'none' ? stage : disabled ? 'disabled' : underReview ? 'review' : paused ? 'paused' : 'waiting';

  const loadDemo = (person: Person = 'Zahra') => {
    setFields(demoFields[person]);
    setInterests(person === 'Zahra' ? ['Reading', 'Baking', 'Walking'] : ['Football', 'Walking', 'Volunteering', 'Cooking']);
    setPhotos(2);
    setPhone((p) => p || '+44 7700 900123');
  };
  /** Puts edits back to how they were if the person leaves without sending them for review. */
  const snapshot = () => () => { setFields(fields); setInterests(interests); setAges(ages); setPhotos(photos); };

  const deliver = useCallback(() => {
    setIntroduced(true); setNotice(null); setTheyOpened(false); setDeadline(null);
    setOpenBy(Date.now() + TWO_DAYS);
    setStage('newProfile');
  }, []);
  const clearMatch = useCallback(() => {
    clearTimers(); setTyping(false); setMessages([]); setDraft('');
    setStage('none'); setOpenBy(null); setDeadline(null); setTheyOpened(false);
  }, [clearTimers]);
  const finish = useCallback((outcome: string, because: Notice | null = null, reported = false) => {
    clearMatch();
    setNotice(because);
    setPast((p) => [{ id: `match-${nextId++}`, letter: match[0], name: `${match[0]}****`, detail: `${outcome} · Today`, long: `${outcome} · Today`, reported }, ...p]);
  }, [clearMatch, match]);

  const submitProfile = () => { setVerified(true); setUnderReview(true); };
  const submitEdit = () => setUnderReview(true);
  const openProfile = () => { setOpenBy(null); setDeadline((d) => d ?? Date.now() + FIVE_MINUTES); };
  const startChat = () => { replyIndex.current = 0; setOpenBy(null); setDeadline(null); setStage('matched'); };
  const interested = () => {
    setStrikes(0);
    if (me === 'Zahra') { startChat(); return; }
    setDeadline(null); setTheyOpened(false); setOpenBy(Date.now() + TWO_DAYS); setStage('awaiting');
  };
  const notForMe = () => { setStrikes(0); finish('Not a match'); };
  const cancelRequest = () => { if (stage === 'awaiting' && !theyOpened) finish('Cancelled'); };
  const endMatch = () => { if (stage === 'matched') finish('Ended'); };
  /** Reporting someone I'm matched with, or viewing, ends it. Reporting a past match leaves any current one alone. */
  const report = (pastId?: string) => {
    if (pastId) { setPast((p) => p.map((x) => (x.id === pastId ? { ...x, reported: true } : x))); return; }
    if (stage === 'none') { setPast((p) => p.map((x, i) => (i === 0 ? { ...x, reported: true } : x))); setNotice(null); return; }
    setStrikes(0);
    finish(stage === 'matched' ? 'Ended' : 'Not a match', null, true);
  };
  const timeUp = useCallback(() => { setStrikes(0); finish('Not a match', 'closed'); }, [finish]);
  const missed = useCallback(() => {
    setStrikes(strikes + 1);
    if (strikes + 1 >= MAX_STRIKES) setDisabled(true);
    finish('Cancelled', 'missed');
  }, [finish, strikes]);
  const noAnswer = useCallback(() => finish('Cancelled', 'noAnswer'), [finish]);

  // The server will own these clocks. For now they run while the app is open.
  useEffect(() => {
    if (deadline === null) return undefined;
    const t = setTimeout(timeUp, Math.max(0, deadline - Date.now()));
    return () => clearTimeout(t);
  }, [deadline, timeUp]);
  useEffect(() => {
    if (openBy === null || theyOpened) return undefined;
    const t = setTimeout(stage === 'awaiting' ? noAnswer : missed, Math.max(0, openBy - Date.now()));
    return () => clearTimeout(t);
  }, [openBy, theyOpened, stage, noAnswer, missed]);
  // Demo: a matchmaker approves after 5 seconds, then sends the first profile 5 seconds later.
  useEffect(() => {
    if (!underReview) return undefined;
    const t = setTimeout(() => setUnderReview(false), 5000);
    return () => clearTimeout(t);
  }, [underReview]);
  useEffect(() => {
    if (!verified || introduced || home !== 'waiting') return undefined;
    const t = setTimeout(deliver, 5000);
    return () => clearTimeout(t);
  }, [verified, introduced, home, deliver]);

  /** Demo only: what the server, a matchmaker or the other person could do next. */
  const demoActions: { title: string; run: () => void }[] = {
    review: [{ title: 'Matchmaker approves my profile', run: () => setUnderReview(false) }],
    waiting: [{ title: 'Matchmaker sends a new profile', run: deliver }],
    paused: [],
    disabled: [{ title: 'Matchmaker switches my profile on', run: () => { setDisabled(false); setStrikes(0); setNotice(null); } }],
    newProfile: deadline !== null ? [{ title: 'The 5 minutes run out', run: timeUp }] : [
      { title: 'The 2 days run out', run: missed },
      ...(me === 'Zahra' ? [{ title: 'He cancels first', run: () => { clearMatch(); setNotice('unavailable'); } }] : []),
    ],
    awaiting: theyOpened
      ? [{ title: 'She’s interested', run: startChat }, { title: 'She says not for me', run: () => finish('Not a match', 'notMatch') }]
      : [{ title: 'She opens my profile', run: () => setTheyOpened(true) }, { title: 'She doesn’t open it in 2 days', run: noAnswer }],
    matched: [{ title: 'The other person ends the match', run: () => finish('Ended', 'ended') }],
  }[home];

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
  /** Nothing is saved anywhere yet, so signing out and deleting the account both start afresh. */
  const reset = () => {
    clearMatch();
    setPhone(''); setCode(''); setFields({}); setInterests([]); setPhotos(0); setAges([28, 36]);
    setVerified(false); setUnderReview(false); setPaused(false); setDisabled(false); setStrikes(0);
    setNotice(null); setIntroduced(false); setPast(startingPast); setAsked([]); setSwitches(startingSwitches);
  };
  const signInDemo = (person: Person) => { reset(); loadDemo(person); setVerified(true); deliver(); };

  return {
    phone, setPhone, code, setCode, fields, setField, interests, setInterests, ages, setAges, photos, setPhotos,
    me, match, home, verified, underReview, paused, setPaused, strikes, notice, clearNotice: () => setNotice(null),
    openBy, deadline, theyOpened, messages, draft, setDraft, typing, support, past, asked, setAsked, switches, setSwitches,
    firstName: (fields['Full name'] ?? '').trim().split(' ')[0] || 'there',
    loadDemo, signInDemo, snapshot, submitProfile, submitEdit, openProfile, interested, notForMe, cancelRequest, endMatch, report,
    send, sendSupport, reset, demoActions,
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
export function useTimeLeft(deadline: number | null, full = FIVE_MINUTES): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (deadline === null) return undefined;
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(t);
  }, [deadline]);
  return deadline === null ? full : Math.min(full, Math.max(0, deadline - now));
}

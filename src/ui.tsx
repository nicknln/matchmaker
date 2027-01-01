import { useState, type ReactNode } from 'react';
import { Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View, type ImageSourcePropType, type PressableStateCallbackType, type StyleProp, type TextInputProps, type TextProps, type TextStyle, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle } from 'react-native-svg';
import HassanPicture from '../assets/Hassan.png';
import ZahraPicture from '../assets/Zahra.png';
import { Icon, type IconName } from './icons';
import { FIVE_MINUTES, useApp, useTimeLeft, type Message } from './store';
import { C, F, shadow } from './theme';

const pressed = (state: PressableStateCallbackType): ViewStyle => ({ opacity: state.pressed ? 0.7 : 1 });
export type Person = 'Zahra' | 'Hassan';
export const people: Record<Person, ImageSourcePropType> = { Zahra: ZahraPicture, Hassan: HassanPicture };

type TProps = TextProps & { size?: number; w?: keyof typeof F; color?: string; center?: boolean };
export function T({ size = 15, w = 'regular', color = C.ink, center, style, ...rest }: TProps) {
  return <Text {...rest} style={[{ fontFamily: F[w], fontSize: size, lineHeight: size * 1.45, color, textAlign: center ? 'center' : 'left' }, style]} />;
}
type WordsProps = { children: ReactNode; size?: number; center?: boolean; style?: StyleProp<TextStyle> };
export const Heading = ({ children, size = 34, center, style }: WordsProps) => (
  <T accessibilityRole="header" size={size} w="semi" center={center} style={[{ lineHeight: size * 1.2, letterSpacing: -0.6 }, style]}>{children}</T>
);
export const Sub = ({ children, size = 15, center, style }: WordsProps) => <T size={size} color={C.muted} center={center} style={style}>{children}</T>;
export const Section = ({ children }: { children: ReactNode }) => <T accessibilityRole="header" size={14} w="semi" color={C.muted} style={{ marginTop: 20, marginBottom: 8, marginHorizontal: 4 }}>{children}</T>;

// Buttons -------------------------------------------------------------------
type ButtonProps = { title: string; icon?: IconName; color?: string; onPress: () => void };
export function CTA({ title, icon, color = C.crimson, disabled = false, onPress }: ButtonProps & { disabled?: boolean }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={title} disabled={disabled} onPress={onPress} style={pressed}>
      <View style={{ minHeight: 60, borderRadius: 30, backgroundColor: disabled ? C.off : color, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 20 }}>
        {icon && <Icon name={icon} size={18} color="#fff" width={1.9} />}
        <T size={16} w="semi" color={disabled ? C.muted : '#fff'}>{title}</T>
      </View>
    </Pressable>
  );
}
export function Pill({ title, icon, color = C.crimson, outlined = false, onPress }: ButtonProps & { outlined?: boolean }) {
  const tint = outlined ? color : '#fff';
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={title} onPress={onPress} style={(s) => [{ flex: 1 }, pressed(s)]}>
      <View style={{ minHeight: 48, borderRadius: 24, paddingHorizontal: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, borderWidth: 1, borderColor: color, backgroundColor: outlined ? 'transparent' : color }}>
        {icon && <Icon name={icon} size={18} color={tint} width={1.9} />}
        <T size={14.5} w="semi" color={tint} numberOfLines={1} adjustsFontSizeToFit style={{ flexShrink: 1 }}>{title}</T>
      </View>
    </Pressable>
  );
}
export function TextButton({ title, icon, color = C.ink, onPress }: ButtonProps) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={title} onPress={onPress} style={pressed}>
      <View style={{ minHeight: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
        {icon && <Icon name={icon} size={18} color={color} width={1.9} />}
        <T w="semi" color={color}>{title}</T>
      </View>
    </Pressable>
  );
}
export function RoundButton({ icon, label, filled = false, dot = false, onPress }: { icon: IconName; label: string; filled?: boolean; dot?: boolean; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={pressed}>
      <View style={{ width: 48, height: 48, borderRadius: 24, borderWidth: 1, borderColor: filled ? C.crimson : C.line, backgroundColor: filled ? C.crimson : '#fff', alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={icon} color={filled ? '#fff' : C.ink} />
        {dot && <View style={{ position: 'absolute', right: 12, top: 11, width: 10, height: 10, borderRadius: 5, backgroundColor: C.crimson }} />}
      </View>
    </Pressable>
  );
}

// Layout --------------------------------------------------------------------
type Edges = ('top' | 'bottom')[];
export function Screen({ children, popup, edges = ['top', 'bottom'] }: { children: ReactNode; popup?: ReactNode; edges?: Edges }) {
  const covered = !!popup;
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <View style={{ flex: 1 }} aria-hidden={covered} importantForAccessibility={covered ? 'no-hide-descendants' : 'auto'}>
        <SafeAreaView edges={edges} style={{ flex: 1 }}>
          <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>{children}</KeyboardAvoidingView>
        </SafeAreaView>
      </View>
      {popup}
    </View>
  );
}
type PageProps = { back?: () => void; header?: ReactNode; children: ReactNode; footer?: ReactNode; popup?: ReactNode; edges?: Edges };
export function Page({ back, header, children, footer, popup, edges }: PageProps) {
  const top = header ?? (back && <View style={{ flexDirection: 'row' }}><RoundButton icon="back" label="Back" onPress={back} /></View>);
  return (
    <Screen popup={popup} edges={edges}>
      {top && <View style={{ paddingHorizontal: 20, paddingVertical: 6 }}>{top}</View>}
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 24 }} keyboardShouldPersistTaps="handled" keyboardDismissMode="interactive" showsVerticalScrollIndicator={false}>{children}</ScrollView>
      {footer && <View style={{ paddingHorizontal: 20, paddingVertical: 8, gap: 6 }}>{footer}</View>}
    </Screen>
  );
}
export function Popup({ children, centered = false }: { children: ReactNode; centered?: boolean }) {
  return (
    <View accessibilityViewIsModal role="dialog" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(253,227,229,0.92)', justifyContent: centered ? 'center' : 'flex-end', paddingHorizontal: centered ? 24 : 0 }}>
      <SafeAreaView edges={centered ? [] : ['bottom']} style={{ backgroundColor: C.bg, borderTopLeftRadius: centered ? 28 : 36, borderTopRightRadius: centered ? 28 : 36, borderBottomLeftRadius: centered ? 28 : 0, borderBottomRightRadius: centered ? 28 : 0, boxShadow: '0 -12px 36px rgba(112,16,40,0.14)' }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 26, paddingBottom: 20, alignItems: centered ? 'center' : 'stretch' }}>{children}</View>
      </SafeAreaView>
    </View>
  );
}
export const Pair = ({ children }: { children: ReactNode }) => <View style={{ flexDirection: 'row', gap: 8, marginTop: 18, alignSelf: 'stretch' }}>{children}</View>;
type BoxProps = { children: ReactNode; style?: StyleProp<ViewStyle> };
export const Card = ({ children, style }: BoxProps) => <View style={[{ backgroundColor: '#fff', borderRadius: 28, paddingHorizontal: 22, paddingVertical: 4 }, shadow, style]}>{children}</View>;
export const Note = ({ icon = 'lock', children, style }: BoxProps & { icon?: IconName }) => (
  <View style={[{ flexDirection: 'row', gap: 10, paddingHorizontal: 14, paddingVertical: 12, borderRadius: 18, backgroundColor: C.blush }, style]}>
    <Icon name={icon} size={18} /><T size={13} style={{ flex: 1 }}>{children}</T>
  </View>
);
export function RowText({ title, detail }: { title: string; detail: string }) {
  return <View style={{ flex: 1, gap: 3 }}><T w="semi">{title}</T><T size={13} color={C.muted}>{detail}</T></View>;
}
export function LinkRow({ title, detail, onPress }: { title: string; detail: string; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={title} accessibilityHint={detail} onPress={onPress} style={pressed}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16, paddingVertical: 14 }}><RowText title={title} detail={detail} /><Icon name="next" size={18} /></View>
    </Pressable>
  );
}
export function Rows({ children }: { children: ReactNode[] }) {
  return <Card>{children.map((child, i) => <View key={i} style={{ borderTopWidth: i > 0 ? 1 : 0, borderColor: C.hair }}>{child}</View>)}</Card>;
}
export function Facts({ title, rows }: { title: string; rows: [string, string][] }) {
  return (
    <>
      <Section>{title}</Section>
      <Rows>{rows.map(([k, v]) => (
        <View key={k} style={{ flexDirection: 'row', gap: 16, paddingVertical: 13 }}><T color={C.muted}>{k}</T><T w="semi" style={{ flex: 1, textAlign: 'right' }}>{v || 'Not added'}</T></View>
      ))}</Rows>
    </>
  );
}
export function Chips({ items, shared = [] }: { items: string[]; shared?: string[] }) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>{items.map((item) => {
      const on = shared.includes(item);
      return <View key={item} style={{ minHeight: 36, justifyContent: 'center', paddingHorizontal: 14, borderRadius: 18, borderWidth: 1, borderColor: on ? C.crimson : C.line, backgroundColor: on ? C.crimson : 'transparent' }}><T size={14} w="medium" color={on ? '#fff' : C.ink}>{item}</T></View>;
    })}</View>
  );
}
export function Avatar({ name, size = 48, ring = true }: { name: Person; size?: number; ring?: boolean }) {
  const inner = size - (ring ? 8 : 0);
  return (
    <View aria-hidden style={{ borderRadius: size, borderWidth: ring ? 2 : 0, borderColor: C.crimson, padding: ring ? 2 : 0 }}>
      <Image source={people[name]} style={{ width: inner, height: inner, borderRadius: size / 2 }} />
    </View>
  );
}

// Forms ---------------------------------------------------------------------
export const FieldBox = ({ label, children }: { label: string; children: ReactNode }) => (
  <View style={{ backgroundColor: '#fff', borderRadius: 18, borderWidth: 1, borderColor: C.line, paddingHorizontal: 16, paddingVertical: 9, marginBottom: 10, gap: 3 }}><T size={12} w="medium" color={C.muted}>{label}</T>{children}</View>
);
export function Input({ label, style, ...rest }: { label: string } & TextInputProps) {
  return <FieldBox label={label}><TextInput accessibilityLabel={label} placeholderTextColor={C.muted} {...rest} style={[{ fontFamily: F.regular, fontSize: 16, color: C.ink, paddingVertical: 3, minHeight: 30 }, style]} /></FieldBox>;
}
type PickProps = { label: string; options: string[]; value: string; onChange: (value: string) => void };
export function Seg({ label, options, value, onChange }: PickProps) {
  return (
    <FieldBox label={label}>
      <View style={{ flexDirection: 'row', gap: 6, marginTop: 3 }}>{options.map((o) => {
        const on = o === value;
        return (
          <Pressable key={o} accessibilityRole="button" accessibilityLabel={`${label}: ${o}`} accessibilityState={{ selected: on }} onPress={() => onChange(o)} style={{ flex: 1 }}>
            <View style={{ minHeight: 40, borderRadius: 20, paddingHorizontal: 6, paddingVertical: 2, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? C.crimson : C.soft }}><T size={options.length > 2 ? 12 : 14} w="semi" color={on ? '#fff' : C.ink} center style={options.length > 2 && { lineHeight: 15 }}>{o}</T></View>
          </Pressable>
        );
      })}</View>
    </FieldBox>
  );
}
export function Choice({ label, options, value, onChange }: PickProps) {
  const [open, setOpen] = useState(false);
  return (
    <FieldBox label={label}>
      <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityValue={{ text: value || 'Not chosen' }} accessibilityState={{ expanded: open }} onPress={() => setOpen(!open)}>
        <View style={{ flexDirection: 'row', alignItems: 'center', minHeight: 30 }}><T size={16} color={value ? C.ink : C.muted} style={{ flex: 1 }}>{value || 'Choose'}</T><Icon name="down" size={18} /></View>
      </Pressable>
      {open && options.map((o) => (
        <Pressable key={o} accessibilityRole="button" accessibilityLabel={o} accessibilityState={{ selected: o === value }} onPress={() => { onChange(o); setOpen(false); }}>
          <View style={{ minHeight: 44, flexDirection: 'row', alignItems: 'center', borderTopWidth: 1, borderColor: C.hair }}><T size={16} w={o === value ? 'semi' : 'regular'} style={{ flex: 1 }}>{o}</T>{o === value && <Icon name="check" size={18} color={C.crimson} width={2.2} />}</View>
        </Pressable>
      ))}
    </FieldBox>
  );
}
export function Reasons({ options, value, onChange }: Omit<PickProps, 'label'>) {
  return (
    <View style={{ gap: 8 }}>{options.map((o) => {
      const on = o === value;
      return (
        <Pressable key={o} accessibilityRole="radio" accessibilityLabel={o} accessibilityState={{ checked: on }} onPress={() => onChange(o)}>
          <View style={{ minHeight: 54, borderRadius: 27, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1, borderColor: on ? C.crimson : C.line, backgroundColor: on ? C.blush : '#fff' }}>
            <View style={{ width: 22, height: 22, borderRadius: 11, borderWidth: on ? 6 : 1.5, borderColor: on ? C.crimson : C.outline, backgroundColor: '#fff' }} /><T size={16} w="semi">{o}</T>
          </View>
        </Pressable>
      );
    })}</View>
  );
}

// Shared pieces -------------------------------------------------------------
export function Countdown({ background = '#fff' }: { background?: string }) {
  const { deadline } = useApp();
  const left = useTimeLeft(deadline);
  const s = Math.ceil(left / 1000);
  return (
    <View accessible accessibilityLabel={`${Math.floor(s / 60)} minutes ${s % 60} seconds left`} style={{ height: 48, borderRadius: 24, paddingLeft: 7, paddingRight: 18, flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: background }}>
      <Svg width={34} height={34} viewBox="0 0 38 38"><Circle cx={19} cy={19} r={17} fill="none" stroke={C.pink} strokeWidth={4} /><Circle cx={19} cy={19} r={17} fill="none" stroke={C.crimson} strokeWidth={4} strokeLinecap="round" strokeDasharray={`${106.8 * (left / FIVE_MINUTES)} 106.8`} transform="rotate(-90 19 19)" /></Svg>
      <T w="semi" style={{ fontVariant: ['tabular-nums'] }}>{`${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} left`}</T>
    </View>
  );
}
export function Bubble({ message: m, seen = false }: { message: Message; seen?: boolean }) {
  return (
    <View style={{ alignSelf: m.mine ? 'flex-end' : 'flex-start', maxWidth: 280, gap: 4 }}>
      <View style={{ paddingHorizontal: 16, paddingVertical: 12, borderTopLeftRadius: 20, borderTopRightRadius: 20, borderBottomRightRadius: m.mine ? 5 : 20, borderBottomLeftRadius: m.mine ? 20 : 5, borderWidth: 1, borderColor: m.mine ? C.crimson : C.line, backgroundColor: m.mine ? C.crimson : '#fff' }}><T color={m.mine ? '#fff' : C.ink}>{m.text}</T></View>
      <T size={12} color={C.muted} style={{ marginHorizontal: 6, textAlign: m.mine ? 'right' : 'left' }}>{m.time + (seen ? ' · Seen' : '')}</T>
    </View>
  );
}
type ComposerProps = { placeholder: string; value: string; onChange: (value: string) => void; onSend: () => void };
export function Composer({ placeholder, value, onChange, onSend }: ComposerProps) {
  const empty = !value.trim();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 8, paddingVertical: 8 }}>
      <TextInput accessibilityLabel={placeholder} placeholder={placeholder} placeholderTextColor={C.muted} value={value} onChangeText={onChange} multiline style={{ flex: 1, height: value.length > 32 ? 78 : 54, borderRadius: 27, borderWidth: 1, borderColor: C.line, backgroundColor: '#fff', paddingHorizontal: 20, paddingTop: 15, paddingBottom: 13, fontFamily: F.regular, fontSize: 16, color: C.ink }} />
      <Pressable accessibilityRole="button" accessibilityLabel="Send" disabled={empty} onPress={onSend} style={pressed}>
        <View style={{ width: 54, height: 54, borderRadius: 27, alignItems: 'center', justifyContent: 'center', backgroundColor: empty ? C.pink : C.crimson }}><Icon name="send" color={empty ? C.muted : '#fff'} /></View>
      </Pressable>
    </View>
  );
}

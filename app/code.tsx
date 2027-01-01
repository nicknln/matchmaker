import { router } from 'expo-router';
import { TextInput, View } from 'react-native';
import { goBack, resetTo } from '../src/nav';
import type { Person } from '../src/people';
import { useApp } from '../src/store';
import { C } from '../src/theme';
import { CTA, Heading, Note, Page, Sub, T, TextButton } from '../src/ui';

export default function Code() {
  const { phone, code, setCode, signInDemo } = useApp();
  const signInAs = (person: Person) => { signInDemo(person); resetTo('/home'); };
  return (
    <Page back={goBack} footer={<>
      <CTA title="Verify" disabled={code.length < 6} onPress={() => router.push('/consent')} />
      <TextButton title="Demo: sign in as Zahra (answers second)" onPress={() => signInAs('Zahra')} />
      <TextButton title="Demo: sign in as Hassan (answers first)" onPress={() => signInAs('Hassan')} />
    </>}>
      <Heading size={30} style={{ marginTop: 20 }}>Enter the code.</Heading>
      <Sub style={{ marginVertical: 10 }}>{`We sent a 6-digit code by text message to ${phone}.`}</Sub>
      <View style={{ marginTop: 12 }}>
        <View aria-hidden style={{ flexDirection: 'row', gap: 8 }}>{[0, 1, 2, 3, 4, 5].map((i) => (
          <View key={i} style={{ flex: 1, height: 58, borderRadius: 14, borderWidth: 1, borderColor: i === code.length ? C.crimson : C.line, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' }}><T size={26} w="medium">{code[i] ?? ''}</T></View>
        ))}</View>
        <TextInput accessibilityLabel="6-digit code" value={code} onChangeText={(v) => setCode(v.replace(/\D/g, '').slice(0, 6))} keyboardType="number-pad" textContentType="oneTimeCode" autoComplete="sms-otp" autoFocus caretHidden style={{ position: 'absolute', width: '100%', height: '100%', opacity: 0.02 }} />
      </View>
      <Note icon="person" style={{ marginTop: 24 }}>Already have an account? You’ll go straight to your home screen. New here? We’ll set up your profile.</Note>
    </Page>
  );
}

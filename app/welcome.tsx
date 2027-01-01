import { router } from 'expo-router';
import { View } from 'react-native';
import { useApp } from '../src/store';
import { C } from '../src/theme';
import { CTA, Heading, Input, Page, Sub } from '../src/ui';

export default function Welcome() {
  const { phone, setPhone } = useApp();
  return (
    <Page footer={<CTA title="Send code" disabled={phone.replace(/\D/g, '').length < 10} onPress={() => router.push('/code')} />}>
      <View aria-hidden style={{ alignSelf: 'center', marginTop: 36, width: 120, height: 120, borderRadius: 60, backgroundColor: C.rose }} />
      <Heading center style={{ marginTop: 28 }}>{'Welcome.\nLet’s get you in.'}</Heading>
      <Sub center style={{ marginTop: 10, marginBottom: 22 }}>Enter your mobile number. We’ll text you a code to sign in, or to set up your profile.</Sub>
      <Input label="Mobile number" value={phone} onChangeText={setPhone} keyboardType="phone-pad" textContentType="telephoneNumber" autoComplete="tel" />
      <Sub size={13} center>Your matchmakers may already have your number, and we’ll find your profile.</Sub>
    </Page>
  );
}

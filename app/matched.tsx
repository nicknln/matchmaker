import { router } from 'expo-router';
import { View } from 'react-native';
import { Circles } from '../src/art';
import { resetTo } from '../src/nav';
import { useApp } from '../src/store';
import { CTA, Heading, Screen, Sub } from '../src/ui';

export default function Matched() {
  const { match } = useApp();
  return (
    <Screen>
      <View style={{ flex: 1, padding: 20 }}>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <Circles width={310} />
          <Heading size={40} center style={{ marginTop: 48 }}>It’s a match!</Heading>
          <Sub size={16} center style={{ marginTop: 12 }}>{`You and ${match} both said yes. Say salaam!`}</Sub>
        </View>
        <CTA title={`Chat to ${match} now!`} icon="chat" onPress={() => { resetTo('/home'); router.push('/chat'); }} />
      </View>
    </Screen>
  );
}

import { View } from 'react-native';
import { Art } from '../src/art';
import { goBack, resetTo } from '../src/nav';
import { useApp } from '../src/store';
import { C } from '../src/theme';
import { CTA, Heading, RoundButton, Screen, Sub, T } from '../src/ui';

export default function Ready() {
  const { openProfile } = useApp();
  return (
    <Screen>
      <View style={{ flex: 1, paddingHorizontal: 20, paddingVertical: 8, gap: 16 }}>
        <View style={{ flexDirection: 'row' }}><RoundButton icon="back" label="Back" onPress={goBack} /></View>
        <View style={{ flex: 1, borderRadius: 36, backgroundColor: C.blush, padding: 24, gap: 10, alignItems: 'stretch' }}>
          <View style={{ alignSelf: 'center', height: 48, borderRadius: 24, paddingHorizontal: 20, justifyContent: 'center', backgroundColor: '#fff' }}><T w="semi">5 minutes to decide</T></View>
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}><Art name="envelope" /></View>
          <Heading size={27} center>{'You’ll see this once.\nDecide in 5 minutes.'}</Heading>
          <Sub center>The clock starts when you open it and keeps running if you leave the app.</Sub>
          <CTA title="View profile" onPress={() => { openProfile(); resetTo('/profile'); }} />
        </View>
      </View>
    </Screen>
  );
}

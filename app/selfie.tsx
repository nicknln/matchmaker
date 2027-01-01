import { useEffect, useRef, useState } from 'react';
import { Pressable, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Icon } from '../src/icons';
import { goBack, resetTo } from '../src/nav';
import { useApp } from '../src/store';
import { C } from '../src/theme';
import { Heading, Page, Sub, T } from '../src/ui';

export default function Selfie() {
  const { submitProfile } = useApp();
  const [progress, setProgress] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);
  const record = () => {
    if (timer.current) return;
    const start = Date.now();
    timer.current = setInterval(() => {
      const p = Math.min(1, (Date.now() - start) / 2000);
      setProgress(p);
      if (p < 1) return;
      if (timer.current) clearInterval(timer.current);
      submitProfile();
      resetTo('/home');
    }, 50);
  };
  return (
    <Page back={goBack} footer={<Pressable accessibilityRole="button" accessibilityLabel="Record and finish" onPress={record} style={{ alignSelf: 'center', marginBottom: 16 }}><View style={{ width: 76, height: 76, borderRadius: 38, borderWidth: 4, borderColor: C.crimson, alignItems: 'center', justifyContent: 'center' }}><View style={{ width: 58, height: 58, borderRadius: 29, backgroundColor: C.crimson }} /></View></Pressable>}>
      <T size={16} w="semi" center>Last step</T>
      <Heading size={26} center style={{ marginTop: 16 }}>{'Slowly turn your head\nleft, then right'}</Heading>
      <View aria-hidden style={{ alignSelf: 'center', marginTop: 24, width: 270, height: 270, alignItems: 'center', justifyContent: 'center' }}>
        <Svg width={270} height={270} viewBox="0 0 270 270" style={{ position: 'absolute' }}>
          <Circle cx={135} cy={135} r={131} fill={C.pink} stroke={C.rose} strokeWidth={5} />
          <Circle cx={135} cy={135} r={131} fill="none" stroke={C.crimson} strokeWidth={6} strokeLinecap="round" strokeDasharray={`${823 * progress} 823`} transform="rotate(-90 135 135)" opacity={progress ? 1 : 0} />
        </Svg>
        <View style={{ zIndex: 1 }}><Icon name="person" size={90} color={C.crimson} /></View>
      </View>
      <Sub center style={{ marginTop: 20 }}>We compare this video with your ID and your photos, to check they’re really you. It isn’t shown to matches.</Sub>
    </Page>
  );
}

import * as ScreenCapture from 'expo-screen-capture';
import { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import { Heading, Pair, Pill, Popup, Sub } from './ui';

/** Blocks screenshots and recording across the whole app, and warns when someone tries. Browsers can't block either. */
export function ScreenshotGuard() {
  const [warning, setWarning] = useState(false);
  useEffect(() => {
    if (Platform.OS === 'web') return undefined;
    ScreenCapture.preventScreenCaptureAsync().catch((e: unknown) => console.warn('Could not block screenshots', e));
    const listener = ScreenCapture.addScreenshotListener(() => setWarning(true));
    return () => listener.remove();
  }, []);
  if (!warning) return null;
  return (
    <Popup centered>
      <Heading size={24} center>Screenshots aren’t allowed</Heading>
      <Sub center style={{ marginTop: 6 }}>Everyone here is trusting others with their photos and details. Please keep them private.</Sub>
      <Pair><Pill title="OK" onPress={() => setWarning(false)} /></Pair>
    </Popup>
  );
}

import { Tabs, type Href, router, usePathname } from 'expo-router';
import { Pressable, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon, type IconName } from '../../src/icons';
import { C, shadow } from '../../src/theme';

const items: { href: Href & string; icon: IconName; label: string }[] = [
  { href: '/home', icon: 'home', label: 'Home' },
  { href: '/matches', icon: 'heart', label: 'My matches' },
  { href: '/support', icon: 'chat', label: 'Chat with matchmakers' },
  { href: '/you', icon: 'person', label: 'You' },
];
function TabBar() {
  const path = usePathname();
  return (
    <SafeAreaView edges={['bottom']} style={{ backgroundColor: C.bg, paddingHorizontal: 20, paddingTop: 8 }}>
      <View accessibilityRole="tablist" style={[{ height: 76, borderRadius: 38, paddingHorizontal: 12, marginBottom: 8, backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, shadow]}>{items.map(({ href, icon, label }) => {
        const on = path === href;
        return (
          <Pressable key={label} accessibilityRole="tab" accessibilityLabel={label} accessibilityState={{ selected: on }} onPress={() => router.navigate(href)}>
            <View style={{ width: 54, height: 54, borderRadius: 27, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? C.crimson : 'transparent' }}><Icon name={icon} size={23} color={on ? '#fff' : C.ink} /></View>
          </Pressable>
        );
      })}</View>
    </SafeAreaView>
  );
}
export default function TabsLayout() {
  return (
    <Tabs tabBar={() => <TabBar />} screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="home" />
      <Tabs.Screen name="matches" />
      <Tabs.Screen name="support" />
      <Tabs.Screen name="you" />
    </Tabs>
  );
}

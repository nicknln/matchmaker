import Svg, { Path } from 'react-native-svg';
import { C } from './theme';

const circle = (x: number, y: number, r: number): string => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
export const HEART = 'M12 20C5.5 15.5 3.5 12 3.5 8.8A4.4 4.4 0 0112 7.2a4.4 4.4 0 018.5 1.6C20.5 12 18.5 15.5 12 20z';
const paths = {
  back: 'M15 5l-7 7 7 7', next: 'M9 6l6 6-6 6', down: 'M6 9l6 6 6-6', send: 'M5 12h14M13 6l6 6-6 6', close: 'M6 6l12 12M18 6L6 18',
  plus: 'M12 5v14M5 12h14', check: 'M5 12.5l4.5 4.5L19 7.5', dots: 'M6 12h.01M12 12h.01M18 12h.01', heart: HEART,
  home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z', chat: 'M4 5h16v11H10l-4 4v-4H4z', bell: 'M6 16V11a6 6 0 0112 0v5l1.5 2h-15zM10 21h4',
  person: `${circle(12, 8, 4)}M4.5 20c1-4 4-5.5 7.5-5.5s6.5 1.5 7.5 5.5`,
  lock: 'M7 11h10a2 2 0 012 2v5a2 2 0 01-2 2H7a2 2 0 01-2-2v-5a2 2 0 012-2zM8 11V8a4 4 0 018 0v3',
  gear: `${circle(12, 12, 3)}M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1`,
  clock: `${circle(12, 12, 9)}M12 7v5l3 2`, eye: `M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z${circle(12, 12, 3)}`,
  shield: 'M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM12 8v4M12 15.5v.01', flag: 'M6 21V4M6 5h11l-2 4 2 4H6',
  broken: `${HEART}M12 7.2l-2 3.3 3.8 2-2.3 3.3`, bin: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5',
  out: 'M14 4H6v16h8M11 12h10M17 8l4 4-4 4', camera: `M4 8h3l2-2.5h6L17 8h3v11H4z${circle(12, 13, 3.5)}`,
} as const;
export type IconName = keyof typeof paths;
type IconProps = { name: IconName; size?: number; color?: string; width?: number; fill?: string };
export function Icon({ name, size = 20, color = C.ink, width = 1.7, fill = 'none' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={color} strokeWidth={name === 'dots' ? 3 : width} strokeLinecap="round" strokeLinejoin="round">
      <Path d={paths[name]} />
    </Svg>
  );
}

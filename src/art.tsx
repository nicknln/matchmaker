import { useEffect, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Animated, Easing, Platform, View } from 'react-native';
import Svg, { Circle, ClipPath, Defs, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import { HEART } from './icons';
import { C, F } from './theme';

const native = Platform.OS !== 'web';

function useReduceMotion(): boolean {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    void AccessibilityInfo.isReduceMotionEnabled().then(setReduce);
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduce);
    return () => sub.remove();
  }, []);
  return reduce;
}
function useLoop(ms: number): Animated.Value {
  const [value] = useState(() => new Animated.Value(0));
  const reduce = useReduceMotion();
  useEffect(() => {
    if (reduce) { value.setValue(0); return undefined; }
    const step = (toValue: number) => Animated.timing(value, { toValue, duration: ms, easing: Easing.inOut(Easing.quad), useNativeDriver: native });
    const loop = Animated.loop(Animated.sequence([step(1), step(0)]));
    loop.start();
    return () => loop.stop();
  }, [ms, reduce, value]);
  return value;
}
function Floating({ children }: { children: ReactNode }) {
  const v = useLoop(1500);
  return <Animated.View style={{ transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [0, -8] }) }] }}>{children}</Animated.View>;
}

function Heart({ x, y, s, fill }: { x: number; y: number; s: number; fill: string }) {
  return <G transform={`translate(${x} ${y}) scale(${s}) translate(-12 -13.5)`}><Path d={HEART} fill={fill} /></G>;
}
function Sparkles() {
  return (
    <>
      <Heart x={38} y={72} s={1.1} fill={C.rose} /><Heart x={214} y={54} s={0.8} fill="#E8899F" /><Heart x={226} y={150} s={0.6} fill={C.crimson} />
      <Path d="M28 146h12M34 140v12" stroke={C.crimson} strokeWidth={3} strokeLinecap="round" />
      <Path d="M176 28h10M181 23v10" stroke={C.rose} strokeWidth={3} strokeLinecap="round" />
      <Circle cx={82} cy={34} r={4} fill={C.rose} /><Circle cx={20} cy={108} r={3} fill="#E8899F" />
      <Ellipse cx={125} cy={204} rx={70} ry={9} fill={C.off} />
    </>
  );
}
const pen = { stroke: C.crimson, strokeWidth: 4.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export type ArtName = 'envelope' | 'search' | 'review' | 'paused' | 'hourglass' | 'broken' | 'shield';
const drawings: Record<ArtName, ReactNode> = {
  envelope: (
    <G transform="rotate(-6 125 120)">
      <Rect x={50} y={68} width={150} height={100} rx={18} fill="#fff" {...pen} />
      <Path d="M56 80L125 131L194 80" fill={C.blush} {...pen} />
      <Circle cx={125} cy={131} r={17} fill={C.crimson} /><Heart x={125} y={131} s={0.78} fill="#fff" />
    </G>
  ),
  search: (
    <>
      <Path d="M152 138L186 174" {...pen} strokeWidth={14} />
      <Circle cx={116} cy={102} r={54} fill="#fff" {...pen} strokeWidth={8} /><Heart x={116} y={104} s={2.6} fill={C.rose} />
    </>
  ),
  review: (
    <>
      <Rect x={70} y={46} width={100} height={130} rx={16} fill="#fff" {...pen} />
      <Circle cx={120} cy={84} r={18} fill={C.rose} />
      <Path d="M92 122h56M100 142h40" {...pen} stroke={C.off} strokeWidth={8} />
      <Path d="M182 160L200 180" {...pen} strokeWidth={10} /><Circle cx={165} cy={142} r={24} fill={C.blush} {...pen} strokeWidth={6} />
    </>
  ),
  paused: (
    <>
      <Path d="M132 50A66 66 0 1 0 184 142A56 56 0 0 1 132 50Z" fill="#fff" {...pen} />
      <Path d="M160 72h22l-22 26h22" fill="none" {...pen} />
    </>
  ),
  hourglass: (
    <G transform="translate(125 118) scale(1.25) translate(-120 -120)">
      <Path d="M88 62H152C152 92 128 108 126 120C128 132 152 148 152 178H88C88 148 112 132 114 120C112 108 88 92 88 62Z" fill="#fff" stroke={C.crimson} strokeWidth={3.6} />
      <Path d="M92 176H148C147 162 134 150 120 142C106 150 93 162 92 176Z" fill={C.rose} />
      <Rect x={74} y={46} width={92} height={16} rx={8} fill={C.crimson} /><Rect x={74} y={178} width={92} height={16} rx={8} fill={C.crimson} />
    </G>
  ),
  broken: (
    <>
      <G transform="translate(125 112) scale(6.4) translate(-12 -13.5)"><Path d={HEART} fill={C.pink} stroke={C.crimson} strokeWidth={0.7} strokeLinejoin="round" /></G>
      <Path d="M125 76L114 98L136 112L118 134L126 150" fill="none" {...pen} />
    </>
  ),
  shield: (
    <>
      <Path d="M125 44L186 68V118C186 152 160 172 125 186C90 172 64 152 64 118V68Z" fill="#fff" {...pen} />
      <Path d="M96 116L118 138L156 96" fill="none" {...pen} strokeWidth={9} />
    </>
  ),
};
export function Art({ name, width = 230 }: { name: ArtName; width?: number }) {
  return <View aria-hidden><Floating><Svg width={width} height={width * 0.92} viewBox="0 0 250 230"><Sparkles />{drawings[name]}</Svg></Floating></View>;
}

/** The two overlapping circles that slide together on a match. */
export function Circles({ width = 300 }: { width?: number }) {
  const reduce = useReduceMotion();
  const lens = `lens${width}`;
  const [join] = useState(() => new Animated.Value(0));
  const beat = useLoop(800);
  useEffect(() => {
    if (reduce) { join.setValue(1); return; }
    Animated.spring(join, { toValue: 1, friction: 7, tension: 40, useNativeDriver: native }).start();
  }, [join, reduce]);
  const d = width * 0.66;
  const slide = (from: number) => join.interpolate({ inputRange: [0, 1], outputRange: [from, 0] });
  const disc = (color: string) => ({ position: 'absolute' as const, width: d, height: d, borderRadius: d / 2, backgroundColor: color });
  const r = 66, scale = beat.interpolate({ inputRange: [0, 1], outputRange: [1, 1.12] });
  return (
    <View aria-hidden style={{ width, height: d }}>
      <Animated.View style={[disc(C.pink), { left: 0, transform: [{ translateX: slide(-60) }] }]} />
      <Animated.View style={[disc(C.rose), { right: 0, transform: [{ translateX: slide(60) }] }]} />
      <Animated.View style={{ position: 'absolute', width, height: d, opacity: join }}>
        <Svg width={width} height={d} viewBox="0 0 200 132">
          <Defs><ClipPath id={lens}><Circle cx={r} cy={r} r={r} /></ClipPath></Defs>
          <Circle cx={200 - r} cy={r} r={r} fill={C.crimson} clipPath={`url(#${lens})`} />
        </Svg>
      </Animated.View>
      <Animated.View style={{ position: 'absolute', width, height: d, alignItems: 'center', justifyContent: 'center', opacity: join, transform: [{ scale }] }}>
        <Svg width={d * 0.24} height={d * 0.24} viewBox="0 0 24 24"><Path d={HEART} fill="#fff" /></Svg>
      </Animated.View>
    </View>
  );
}

const how: ReactNode[] = [
  <>
    <Circle cx={52} cy={128} r={34} fill="#fff" opacity={0.45} /><Circle cx={248} cy={128} r={34} fill="#fff" opacity={0.45} />
    <Circle cx={150} cy={120} r={74} fill="#fff" /><Circle cx={150} cy={104} r={23} fill={C.rose} />
    <Path d="M104 178c4-34 24-44 46-44s42 10 46 44z" fill={C.rose} /><Circle cx={212} cy={62} r={20} fill={C.crimson} />
    <SvgText x={212} y={70} fontSize={22} fill="#fff" fontFamily={F.semi} textAnchor="middle">1</SvgText>
  </>,
  <>
    <Rect x={78} y={34} width={150} height={160} rx={24} fill="#fff" /><Circle cx={153} cy={88} r={28} fill={C.rose} />
    <Rect x={104} y={132} width={98} height={10} rx={5} fill={C.off} /><Rect x={118} y={152} width={70} height={10} rx={5} fill={C.blush} />
    <Circle cx={226} cy={48} r={24} fill={C.crimson} /><Heart x={226} y={49} s={1.1} fill="#fff" />
  </>,
  <>
    <Circle cx={150} cy={122} r={76} fill="none" stroke="#fff" strokeWidth={14} />
    <Circle cx={150} cy={122} r={76} fill="none" stroke={C.crimson} strokeWidth={14} strokeLinecap="round" strokeDasharray="330 478" transform="rotate(-90 150 122)" />
    <SvgText x={150} y={138} fontSize={46} fill={C.ink} fontFamily={F.light} textAnchor="middle">5:00</SvgText>
  </>,
  <>
    <Circle cx={94} cy={108} r={52} fill="#fff" /><Path d="M78 92l32 32M110 92l-32 32" stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
    <Circle cx={206} cy={108} r={52} fill={C.crimson} /><Heart x={206} y={110} s={2} fill="#fff" />
    <SvgText x={94} y={196} fontSize={16} fill={C.ink} fontFamily={F.semi} textAnchor="middle">Not for me</SvgText>
    <SvgText x={206} y={196} fontSize={16} fill={C.ink} fontFamily={F.semi} textAnchor="middle">Interested</SvgText>
  </>,
  <>
    <Rect x={34} y={40} width={170} height={60} rx={26} fill="#fff" /><SvgText x={119} y={77} fontSize={20} fill={C.ink} fontFamily={F.medium} textAnchor="middle">Salaam! 👋</SvgText>
    <Rect x={44} y={120} width={222} height={60} rx={26} fill={C.crimson} /><SvgText x={155} y={157} fontSize={20} fill="#fff" fontFamily={F.medium} textAnchor="middle">Walaikum salaam</SvgText>
    <Heart x={244} y={54} s={1.1} fill={C.crimson} /><Circle cx={40} cy={206} r={7} fill="#fff" />
  </>,
];
export function HowArt({ page }: { page: number }) {
  return <Floating><Svg key={page} width={300} height={240} viewBox="0 0 300 240">{how[page]}</Svg></Floating>;
}

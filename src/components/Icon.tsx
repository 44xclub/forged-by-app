import Svg, { Path, Circle } from 'react-native-svg';

const P: Record<string, string> = {
  home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z',
  train: 'M3 10v4M6 7v10M18 7v10M21 10v4M6 12h12',
  plus: 'M12 5v14M5 12h14',
  users: 'M16 19c0-2.8-2.2-5-5-5s-5 2.2-5 5M11 11a3 3 0 100-6 3 3 0 000 6M18 19c0-2-1-3.6-2.5-4.4M15 5.3a3 3 0 010 5.4',
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8M5 20c0-3.9 3.1-7 7-7s7 3.1 7 7',
  back: 'M15 5l-7 7 7 7',
  chev: 'M9 5l7 7-7 7',
  down: 'M6 9l6 6 6-6',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  x: 'M6 6l12 12M18 6L6 18',
  trash: 'M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12',
  play: 'M8 5.5v13l11-6.5z',
  heart: 'M12 20s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.5-7 10-7 10z',
  bubble: 'M5 18l1.5-3.5A7 7 0 1112 19a7 7 0 01-3.4-.9z',
  food: 'M7 3v8a2 2 0 002 2v8M11 3v8M15 3c-1.5 2-1.5 6 0 8v10',
  search: 'M11 18a7 7 0 100-14 7 7 0 000 14M20 20l-4-4',
  clock: 'M12 21a9 9 0 100-18 9 9 0 000 18M12 7v5l3 2',
  flame: 'M12 21c-4 0-6-2.7-6-6 0-4 4-6 4-10 3 2 4 4 4 6 1-1 1.5-2 1.5-3 2 2 2.5 4.5 2.5 7 0 3.3-2 6-6 6z',
  edit: 'M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4',
  run: 'M14 4.5a1.5 1.5 0 100-.01M8 20l3-6 3 2v5M6 11l3-3 4 1 2 3 3 1',
  book: 'M5 4h10a3 3 0 013 3v13H8a3 3 0 01-3-3zM5 17a3 3 0 013-3h10',
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  lock: 'M6 11h12v9H6zM8 11V8a4 4 0 018 0v3',
  watch: 'M8 7h8v10H8zM9 7l1-4h4l1 4M9 17l1 4h4l1-4',
  chart: 'M4 19h16M7 15l4-5 3 3 5-7',
  camera: 'M4 8h4l2-3h4l2 3h4v11H4zM12 17a3.5 3.5 0 100-7 3.5 3.5 0 000 7',
  moon: 'M19 14.5A7.5 7.5 0 019.5 5 7.5 7.5 0 1019 14.5z',
  bolt: 'M13 3L5 14h6l-1 7 8-11h-6z',
  pulse: 'M3 12h4l2-5 4 10 2-5h6',
};

export function Icon({ name, size = 20, color = '#fff', stroke = 1.8, fill }: { name: keyof typeof P | string; size?: number; color?: string; stroke?: number; fill?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {name === 'dot' ? <Circle cx={12} cy={12} r={4} fill={color} /> : (
        <Path d={P[name] || ''} stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" fill={fill || 'none'} />
      )}
    </Svg>
  );
}

import type { ReactNode } from 'react';

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
/** Lines that cut through a filled shape use the tile background. */
const cut = { ...stroke, stroke: 'var(--tile-bg)' } as const;

const label = (text: string, x: number, y: number, size: number, fill = 'currentColor') => (
  <text x={x} y={y} fontSize={size} fontWeight={700} fontFamily="var(--display)" textAnchor="middle" fill={fill}>
    {text}
  </text>
);
const badge = (text: string, size = 11) => (
  <>
    <rect x="1" y="1" width="22" height="22" rx="5" />
    {label(text, 12, 16, size, 'var(--tile-bg)')}
  </>
);

const MARKS = {
  html5: <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z" />,
  css3: <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z" />,
  javascript: <><rect width="24" height="24" rx="1.5" />{label('JS', 14.5, 20.5, 12.5, 'var(--tile-bg)')}</>,
  typescript: <><rect width="24" height="24" rx="1.5" />{label('TS', 14.5, 20.5, 12.5, 'var(--tile-bg)')}</>,
  react: (
    <>
      <circle cx="12" cy="12" r="2.1" />
      <g {...stroke} strokeWidth={1.2}>
        <ellipse cx="12" cy="12" rx="11" ry="4.2" />
        <ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(120 12 12)" />
      </g>
    </>
  ),
  redux: (
    <>
      {[0, 120, 240].map((a) => (
        <g key={a} transform={`rotate(${a} 12 13)`}>
          <path d="M7.2 14.5C6 8 9 2.5 12.5 2.5c3 0 4.6 2.6 4.3 5.6" {...stroke} />
          <circle cx="7.4" cy="15" r="1.7" />
        </g>
      ))}
    </>
  ),
  bootstrap: badge('B', 15),
  tailwind: <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />,
  jquery: (
    <g {...stroke} strokeWidth={2}>
      <path d="M3.2 6.5C.6 13 4.5 21 12.5 21c4 0 7-1.6 8.8-4.6" />
      <path d="M7.4 5c-1.9 5 .9 11 6.8 11 3 0 5-1 6.4-3" />
      <path d="M11.8 3.6c-1.2 3.4.6 7.2 4.4 7.2 1.8 0 3.1-.6 4-1.8" />
    </g>
  ),
  node: <><path d="M12 1.2 21.4 6.6v10.8L12 22.8 2.6 17.4V6.6z" {...stroke} />{label('JS', 12, 15.6, 9.5)}</>,
  django: badge('dj', 12),
  mongodb: <><path d="M12 .8c.9 2.4 5.4 5.2 5.4 11.2 0 4.300-2.600 6.900-4.800 8.300h-1.200C9.200 18.900 6.600 16.300 6.600 12 6.600 6 11.100 3.200 12 .8z" /><path d="M12 8v15" {...cut} strokeWidth={1} /><path d="M12 19.500v3.700" {...stroke} strokeWidth={1.300} /></>,
  git: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="1.8" transform="rotate(45 12 12)" />
      <path d="M9.200 5.800 12 8.600v7.800M12 8.900l3.600 3.600" {...cut} />
      <g fill="var(--tile-bg)"><circle cx="12" cy="8.600" r="1.700" /><circle cx="12" cy="16.400" r="1.700" /><circle cx="15.800" cy="12.500" r="1.700" /></g>
    </>
  ),
  github: <path d="M12 .297c-6.630 0-12 5.373-12 12 0 5.303 3.438 9.800 8.205 11.385.600.113.820-.258.820-.577 0-.285-.010-1.040-.015-2.040-3.338.724-4.042-1.610-4.042-1.610C4.422 18.070 3.633 17.700 3.633 17.700c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.070 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.760-1.605-2.665-.300-5.466-1.332-5.466-5.930 0-1.310.465-2.380 1.235-3.220-.135-.303-.540-1.523.105-3.176 0 0 1.005-.322 3.300 1.230.960-.267 1.980-.399 3-.405 1.020.006 2.040.138 3 .405 2.280-1.552 3.285-1.230 3.285-1.230.645 1.653.240 2.873.120 3.176.765.840 1.230 1.910 1.230 3.220 0 4.610-2.805 5.625-5.475 5.920.420.360.810 1.096.810 2.220 0 1.606-.015 2.896-.015 3.286 0 .315.210.690.825.570C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />,
  chrome: (
    <g {...stroke} strokeWidth={1.7}>
      <circle cx="12" cy="12" r="10.500" />
      <circle cx="12" cy="12" r="4.200" fill="currentColor" stroke="none" />
      <path d="M12 6.200h8.700M7 14.900 2.600 7.300M17 14.900l-4.400 7.600" />
    </g>
  ),
  vscode: <path d="M23.150 2.587L18.210.210a1.494 1.494 0 0 0-1.705.290l-9.460 8.630-4.120-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.740L3.899 12 .326 15.260a1 1 0 0 0 .001 1.479L1.650 17.940a.999.999 0 0 0 1.276.057l4.120-3.128 9.460 8.630a1.492 1.492 0 0 0 1.704.290l4.942-2.377A1.500 1.500 0 0 0 24 20.060V3.939a1.500 1.500 0 0 0-.850-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z" />,
  claude: (
    <g {...stroke} strokeWidth={2}>
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d={i % 2 ? 'M12 9.500V2.800' : 'M12 9.500V1.300'} transform={`rotate(${i * 30} 12 12)`} />
      ))}
    </g>
  ),
  antigravity: badge('Ag'),
} satisfies Record<string, ReactNode>;

export type TechName = keyof typeof MARKS;

/** Decorative brand mark; the visible label next to it carries the name. */
export function TechIcon({ name }: { name: TechName }) {
  return (
    <svg className="tech-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      {MARKS[name]}
    </svg>
  );
}

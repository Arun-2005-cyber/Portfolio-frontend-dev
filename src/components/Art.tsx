import { useId } from 'react';

/** Illustrated project backgrounds, drawn as inline SVG (no image requests). */
function useGradientId(): string {
  return `g${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
}

export function EcomArt({ label = 'Illustration of a shopping dashboard with a cart and checkout' }: { label?: string }) {
  const gid = useGradientId();
  return (
    <svg className="art" viewBox="0 0 480 190" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      <defs>
      <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF6DF"/><stop offset="1" stopColor="#F9D79A"/></linearGradient>
      </defs>
      <rect width="480" height="190" fill={`url(#${gid})`}/>
      <path d="M0 150c80-40 150-20 230 0s170 30 250-25v65H0z" fill="#F4C878" opacity=".75"/>
      <g transform="rotate(-8 60 60)"><rect x="34" y="34" width="50" height="62" rx="9" fill="#fff" opacity=".9"/><rect x="43" y="66" width="8" height="20" rx="2" fill="#E3AF57"/><rect x="55" y="56" width="8" height="30" rx="2" fill="#E3AF57"/><rect x="43" y="46" width="30" height="6" rx="3" fill="#D99A32"/></g>
      <g transform="rotate(7 100 150)"><rect x="70" y="118" width="46" height="56" rx="9" fill="#fff" opacity=".85"/><rect x="80" y="146" width="7" height="18" rx="2" fill="#E3AF57"/><rect x="92" y="136" width="7" height="28" rx="2" fill="#E3AF57"/></g>
      <rect x="130" y="24" width="240" height="140" rx="16" fill="#fff" opacity=".55" stroke="#fff"/>
      <rect x="144" y="40" width="130" height="50" rx="10" fill="#fff" opacity=".85"/>
      <circle cx="170" cy="65" r="15" fill="#D99A32"/><path d="M163 62h14l-2 8h-10z" fill="#fff"/>
      <path className="a-line" pathLength="1" d="M198 58h10l3 12h18" fill="none" stroke="#E3AF57" strokeWidth="3" strokeLinecap="round"/>
      <rect x="144" y="100" width="130" height="52" rx="10" fill="#fff" opacity=".85"/>
      <g className="a-bars" fill="#E3AF57"><rect x="156" y="118" width="7" height="24" rx="2"/><rect x="170" y="110" width="7" height="32" rx="2"/><rect x="184" y="122" width="7" height="20" rx="2"/><rect x="198" y="106" width="7" height="36" rx="2"/><rect x="212" y="116" width="7" height="26" rx="2"/></g>
      <g className="a-pop">
      <rect x="286" y="40" width="70" height="112" rx="10" fill="#fff" opacity=".9"/>
      <text x="300" y="58" fontFamily="sans-serif" fontSize="8" fill="#9A6A1C">Checkout</text>
      <text x="304" y="98" fontFamily="Space Grotesk, sans-serif" fontSize="30" fontWeight="700" fill="#8A5A14">13</text>
      <text x="300" y="124" fontFamily="sans-serif" fontSize="9" fill="#9A6A1C">$90.0</text>
      <rect x="298" y="132" width="46" height="12" rx="6" fill="#D99A32"/>
      </g>
    </svg>
  );
}

export function SocialArt({ label = 'Illustration of chat bubbles and a social feed' }: { label?: string }) {
  const gid = useGradientId();
  return (
    <svg className="art" viewBox="0 0 480 190" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      <defs>
      <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF6DF"/><stop offset="1" stopColor="#F9D79A"/></linearGradient>
      </defs>
      <rect width="480" height="190" fill={`url(#${gid})`}/>
      <path d="M0 152c90-42 160-22 240 0s160 26 240-22v60H0z" fill="#F4C878" opacity=".55"/>
      <g fill="#fff">
      <g className="a-pop"><rect x="40" y="22" width="130" height="52" rx="12" opacity=".95"/><circle cx="66" cy="48" r="14" fill="#F2B23E"/><rect x="88" y="38" width="66" height="6" rx="3" fill="#F0D49B"/><rect x="88" y="52" width="46" height="6" rx="3" fill="#FBE7BF"/></g>
      <g className="a-pop"><rect x="196" y="14" width="46" height="46" rx="12" opacity=".92"/><circle cx="219" cy="34" r="10" fill="#D99A32"/></g>
      <g className="a-pop"><rect x="70" y="92" width="110" height="46" rx="12" opacity=".95"/><circle cx="92" cy="115" r="11" fill="#8FBF9F"/><rect x="110" y="106" width="56" height="5" rx="2.5" fill="#F3E3C3"/><rect x="110" y="118" width="38" height="5" rx="2.5" fill="#F8EED8"/></g>
      <rect x="250" y="34" width="112" height="118" rx="12" opacity=".97"/>
      <circle cx="272" cy="56" r="10" fill="#D99A32"/><rect x="290" y="50" width="52" height="6" rx="3" fill="#F0D49B"/>
      <circle cx="270" cy="88" r="8" fill="#E3AF57"/><rect x="284" y="84" width="60" height="5" rx="2.5" fill="#F3E3C3"/>
      <rect x="264" y="106" width="86" height="5" rx="2.5" fill="#F6EBD3"/><rect x="264" y="118" width="70" height="5" rx="2.5" fill="#F6EBD3"/><rect x="264" y="130" width="54" height="5" rx="2.5" fill="#F6EBD3"/>
      <g className="a-pop"><rect x="384" y="42" width="66" height="56" rx="12" opacity=".92"/><circle cx="404" cy="62" r="10" fill="#E9A48F"/><rect x="394" y="80" width="46" height="5" rx="2.5" fill="#FBE7BF"/></g>
      <rect x="378" y="118" width="70" height="34" rx="12" opacity=".8"/>
      </g>
    </svg>
  );
}

export function PowerArt({ label = 'Illustration of an applicant table, a usage chart and a light bulb' }: { label?: string }) {
  const gid = useGradientId();
  return (
    <svg className="art" viewBox="0 0 480 190" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      <defs>
      <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF6DF"/><stop offset="1" stopColor="#F9D79A"/></linearGradient>
      </defs>
      <rect width="480" height="190" fill={`url(#${gid})`}/>
      <path d="M0 150c80-40 150-20 230 0s170 30 250-25v65H0z" fill="#F4C878" opacity=".55"/>
      <circle className="a-glow" cx="76" cy="80" r="46" fill="#fff" opacity=".55"/>
      <path d="M76 48a30 30 0 0 0-17 54c4 4 6 7 6 11h22c0-4 2-7 6-11a30 30 0 0 0-17-54z" fill="#F2B23E"/>
      <path d="M80 62 66 84h10l-4 17 15-23H77z" fill="#fff"/>
      <rect x="65" y="117" width="22" height="5" rx="2.5" fill="#B9822A"/><rect x="68" y="125" width="16" height="5" rx="2.5" fill="#B9822A"/>
      <rect x="146" y="26" width="186" height="138" rx="14" fill="#fff" opacity=".95"/>
      <rect x="160" y="40" width="104" height="14" rx="7" fill="#FBE7BF"/><rect x="272" y="40" width="46" height="14" rx="7" fill="#D99A32"/>
      <g fill="#F3E3C3"><rect x="180" y="69" width="74" height="6" rx="3"/><rect x="180" y="91" width="60" height="6" rx="3"/><rect x="180" y="113" width="80" height="6" rx="3"/><rect x="180" y="135" width="54" height="6" rx="3"/></g>
      <g fill="#E3AF57"><circle cx="167" cy="72" r="6"/><circle cx="167" cy="94" r="6"/><circle cx="167" cy="116" r="6"/><circle cx="167" cy="138" r="6"/></g>
      <g fill="#8FBF9F"><rect x="282" y="67" width="36" height="10" rx="5"/><rect x="282" y="111" width="36" height="10" rx="5"/></g>
      <g fill="#E9A48F"><rect x="282" y="89" width="36" height="10" rx="5"/><rect x="282" y="133" width="36" height="10" rx="5"/></g>
      <rect x="350" y="48" width="96" height="94" rx="14" fill="#fff" opacity=".92"/>
      <g className="a-bars" fill="#E3AF57"><rect x="364" y="100" width="10" height="28" rx="3"/><rect x="380" y="84" width="10" height="44" rx="3"/><rect x="396" y="92" width="10" height="36" rx="3"/><rect x="412" y="66" width="10" height="62" rx="3"/></g>
    </svg>
  );
}

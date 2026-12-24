/**
 * The one farmer character used across the site. Same face, turban and towel everywhere;
 * only the pose changes: namaste | wave | present | basket.
 */
const SKIN = '#A8693D';
const SKIN_DARK = '#8C5430';
const CLOTH = '#FFFDF8';
const FOLD = '#E3D6BF';
const INK = '#38281B';

const Sleeve = ({ d }) => (
  <>
    <path d={d} stroke={FOLD} strokeWidth="43" />
    <path d={d} stroke={CLOTH} strokeWidth="39" />
  </>
);
const Forearm = ({ d }) => <path d={d} stroke={SKIN} strokeWidth="21" />;

const ARM_DOWN_LEFT = (
  <>
    <Forearm d="M80 268 L78 318" />
    <circle cx="78" cy="326" r="13" fill={SKIN} stroke="none" />
    <Sleeve d="M104 208 L82 262" />
  </>
);

function Arms({ pose }) {
  const group = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' };
  if (pose === 'wave') {
    return (
      <g {...group}>
        {ARM_DOWN_LEFT}
        <g className="farmer-wave">
          <Forearm d="M232 208 L248 146" />
          <path d="M242 128 L234 106 M249 126 L247 101 M256 128 L260 104 M240 138 L226 128" stroke={SKIN} strokeWidth="8.5" />
          <circle cx="249" cy="134" r="14" fill={SKIN} stroke="none" />
        </g>
        <Sleeve d="M196 210 L230 216" />
      </g>
    );
  }
  if (pose === 'present') {
    return (
      <g {...group}>
        {ARM_DOWN_LEFT}
        <Forearm d="M228 246 L270 222" />
        <path d="M278 214 L298 204 M280 219 L302 213 M280 225 L300 223 M274 212 L280 198" stroke={SKIN} strokeWidth="8" />
        <circle cx="276" cy="219" r="12" fill={SKIN} stroke="none" />
        <Sleeve d="M196 208 L222 246" />
      </g>
    );
  }
  if (pose === 'basket') {
    return (
      <g {...group}>
        <Sleeve d="M104 208 L78 262" />
        <Sleeve d="M196 208 L222 262" />
        <g stroke="none">
          <path d="M96 262 Q104 232 124 238 Q134 214 154 232 Q176 218 184 240 Q202 238 206 262 Z" fill="#E6A329" />
          <path d="M112 258 Q116 240 130 246 M150 254 Q152 236 164 240 M178 258 Q182 246 194 250" stroke="#B87A17" strokeWidth="3" fill="none" />
          <path d="M126 240 Q118 214 98 210 Q104 232 126 240 Z M168 234 Q178 208 200 206 Q194 230 168 234 Z" fill="#649132" />
          <path d="M76 262 H224 L208 318 Q150 332 92 318 Z" fill="#80592F" />
          <path d="M82 280 H218 M88 298 H212" stroke="#DDAE66" strokeWidth="4" />
          <path d="M112 264 L118 320 M150 264 V326 M188 264 L182 320" stroke="#64431F" strokeWidth="3" />
          <rect x="70" y="256" width="160" height="13" rx="6.5" fill="#DDAE66" />
        </g>
        <Forearm d="M80 276 L96 304" />
        <Forearm d="M220 276 L204 304" />
      </g>
    );
  }
  return (
    <g {...group}>
      <Forearm d="M84 268 L138 240" />
      <Forearm d="M216 268 L162 240" />
      <Sleeve d="M104 208 L82 262" />
      <Sleeve d="M196 208 L218 262" />
      <path d="M137 246 Q132 214 149 194 L151 194 Q168 214 163 246 Z" fill={SKIN} stroke={SKIN_DARK} strokeWidth="2" />
      <path d="M150 196 V246" stroke={SKIN_DARK} strokeWidth="2.5" />
    </g>
  );
}

export default function Farmer({ pose = 'namaste', bust = false, className = '' }) {
  return (
    <svg
      className={`farmer ${className}`}
      viewBox={bust ? '40 18 270 262' : '30 18 280 500'}
      role="img"
      aria-label="Your Raithu Bazar farmer, smiling"
    >
      {!bust && (
        <>
          <g fill={SKIN}>
            <ellipse cx="116" cy="500" rx="25" ry="10" />
            <ellipse cx="186" cy="500" rx="25" ry="10" />
          </g>
          <path d="M94 502 H138 M164 502 H208" stroke="#64431F" strokeWidth="7" strokeLinecap="round" />
          <path d="M94 300 L88 484 Q118 496 145 484 L150 366 L156 484 Q184 496 214 484 L206 300 Z" fill={CLOTH} stroke={FOLD} strokeWidth="2" />
          <path d="M88 470 Q118 482 145 470 M156 470 Q184 482 213 470" fill="none" stroke="#E6A329" strokeWidth="6" />
          <path d="M150 316 V366 M126 326 Q120 390 116 462 M176 326 Q184 390 188 462" fill="none" stroke={FOLD} strokeWidth="3" />
        </>
      )}
      <path d="M96 196 Q150 172 204 196 L212 330 Q150 346 88 330 Z" fill={CLOTH} stroke={FOLD} strokeWidth="2" />
      <path d="M132 150 H168 V186 Q150 214 132 186 Z" fill={SKIN_DARK} />
      <path d="M130 180 L150 216 L170 180 M150 216 V326" fill="none" stroke={FOLD} strokeWidth="3" strokeLinejoin="round" />

      <path d="M174 180 Q196 184 206 194 L200 314 L168 312 Z" fill="#F3F7EC" stroke="#649132" strokeWidth="2" />
      <path d="M182 184 L177 312 M194 188 L190 313 M172 214 L204 218 M171 244 L203 248 M170 274 L202 278 M169 300 L200 303" fill="none" stroke="#649132" strokeWidth="2.5" opacity=".75" />

      <Arms pose={pose} />

      <ellipse cx="107" cy="118" rx="8" ry="12" fill={SKIN_DARK} />
      <ellipse cx="193" cy="118" rx="8" ry="12" fill={SKIN_DARK} />
      <path d="M108 70 V104 Q108 170 150 172 Q192 170 192 104 V70 Z" fill={SKIN} />
      <path d="M98 94 Q92 40 146 32 Q206 30 203 92 Q152 72 98 94 Z" fill="#E6A329" />
      <path d="M99 78 Q140 40 198 62 M104 58 Q146 26 190 46 M98 92 Q150 64 203 90" fill="none" stroke="#B87A17" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M196 60 Q222 52 218 80 Q208 78 200 84 Z" fill="#E6A329" stroke="#B87A17" strokeWidth="2.5" />
      <g fill="none" stroke={INK} strokeLinecap="round">
        <path d="M121 102 Q129 96 138 101 M162 101 Q171 96 179 102" strokeWidth="4.5" />
        <path d="M123 117 Q130 109 137 117 M163 117 Q170 109 177 117" strokeWidth="4" />
        <path d="M150 116 Q143 132 151 133" stroke={SKIN_DARK} strokeWidth="3.5" />
      </g>
      <path d="M133 146 Q150 154 167 146 Q164 162 150 162 Q136 162 133 146 Z" fill="#FFF" stroke={SKIN_DARK} strokeWidth="1.5" />
      <path d="M150 138 Q138 134 129 142 Q124 146 118 143 Q124 156 138 151 Q146 149 150 145 Q154 149 162 151 Q176 156 182 143 Q176 146 171 142 Q162 134 150 138 Z" fill={INK} />
      <g fill="#C9814F" opacity=".6"><circle cx="120" cy="133" r="7" /><circle cx="180" cy="133" r="7" /></g>
    </svg>
  );
}

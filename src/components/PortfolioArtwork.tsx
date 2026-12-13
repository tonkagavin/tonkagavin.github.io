import { useId } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { ProjectGroupId } from '../data/portfolioData';

function orbPoint(lat: number, lon: number) {
  const x = Math.cos(lat) * Math.cos(lon);
  const y = Math.sin(lat);
  const z = Math.cos(lat) * Math.sin(lon);
  const tilt = 0.49;
  const vertical = y * Math.cos(tilt) - z * Math.sin(tilt);
  const depth = y * Math.sin(tilt) + z * Math.cos(tilt);
  const radius = 125 / (1 - depth * 0.17);
  return [267 + radius * (x * 0.955 - vertical * 0.296), 202 + radius * (x * 0.296 + vertical * 0.955), depth];
}

const meridians = Array.from({ length: 18 }, (_, index) =>
  Array.from({ length: 41 }, (_, step) => orbPoint((step / 40 - 0.5) * Math.PI, (index * Math.PI) / 9))
);
const parallels = Array.from({ length: 11 }, (_, index) =>
  Array.from({ length: 61 }, (_, step) => orbPoint(((index - 5) * Math.PI) / 13, (step * Math.PI) / 30))
);
const nodes = meridians.flatMap((line, index) =>
  line.filter((point, step) => point[2] > -0.25 && (step + index * 3) % 5 === 0)
);
const stars = [
  [91, 96], [106, 243], [142, 308], [166, 61], [193, 341],
  [237, 41], [298, 354], [342, 44], [387, 82], [431, 107],
  [441, 217], [463, 267], [416, 316], [363, 328], [76, 182],
  [477, 147], [112, 332], [402, 51], [465, 333], [289, 69],
];

export function NeuralOrb() {
  const id = useId();
  return (
    <figure aria-hidden="true" className="relative mx-auto w-full max-w-[560px]">
      <svg viewBox="0 0 535 408" className="block w-full">
        <defs>
          <radialGradient id={`${id}-halo`}>
            <stop stopColor="#7944db" stopOpacity=".38" />
            <stop offset=".54" stopColor="#422879" stopOpacity=".24" />
            <stop offset="1" stopColor="#161436" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${id}-body`} cx=".37" cy=".3" r=".7">
            <stop stopColor="#291c50" />
            <stop offset=".65" stopColor="#15112e" />
            <stop offset="1" stopColor="#7951bb" stopOpacity=".37" />
          </radialGradient>
          <linearGradient id={`${id}-line`} x2="1" y2="1">
            <stop stopColor="#6a92fa" />
            <stop offset=".55" stopColor="#9466ed" />
            <stop offset="1" stopColor="#f3a5f4" />
          </linearGradient>
          <pattern id={`${id}-grid`} width="26" height="26" patternUnits="userSpaceOnUse">
            <path d="M26 0H0V26" fill="none" stroke="#a99cff" strokeOpacity=".16" strokeWidth=".65" />
          </pattern>
          <mask id={`${id}-grid-fade`}>
            <ellipse cx="267" cy="201" rx="251" ry="200" fill={`url(#${id}-mask)`} />
          </mask>
          <radialGradient id={`${id}-mask`}>
            <stop offset=".14" stopColor="white" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <filter id={`${id}-glow`} x="-.8" y="-.8" width="2.6" height="2.6">
            <feGaussianBlur stdDeviation="2.9" />
          </filter>
        </defs>
        <ellipse cx="267" cy="202" rx="252" ry="201" fill={`url(#${id}-halo)`} />
        <path d="M0 0H535V408H0Z" fill={`url(#${id}-grid)`} mask={`url(#${id}-grid-fade)`} />
        <g fill="none" stroke={`url(#${id}-line)`} strokeWidth=".9">
          <circle cx="267" cy="202" r="158" opacity=".29" strokeDasharray="2 5" />
          <circle cx="267" cy="202" r="176" opacity=".19" />
          <ellipse cx="267" cy="202" rx="208" ry="82" transform="rotate(-22 267 202)" opacity=".5" />
          <ellipse cx="267" cy="202" rx="194" ry="83" transform="rotate(32 267 202)" opacity=".28" strokeDasharray="5 6" />
        </g>
        <circle cx="267" cy="202" r="128" fill={`url(#${id}-body)`} stroke="#ac7fee" strokeOpacity=".48" />
        <g fill="none" stroke={`url(#${id}-line)`} strokeWidth=".68">
          {[...meridians, ...parallels].map((line, index) => (
            <polyline
              key={index}
              points={line.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')}
              opacity={index % 3 === 0 ? 0.58 : 0.35}
            />
          ))}
        </g>
        {nodes.map(([x, y, depth], index) => (
          <circle
            key={index}
            cx={x}
            cy={y}
            r={index % 7 === 0 ? 2.1 : 1.15}
            fill={index % 3 === 0 ? '#f4bbff' : '#baa9ff'}
            opacity={0.42 + depth * 0.49}
          />
        ))}
        <path
          d="M78 267C126 302 266 276 362 224C420 193 459 163 460 140"
          fill="none"
          stroke={`url(#${id}-line)`}
          strokeWidth="1.2"
          opacity=".75"
        />
        {stars.map(([x, y], index) => (
          <circle
            key={index}
            cx={x}
            cy={y}
            r={index % 4 === 0 ? 2 : 1}
            fill={index % 2 === 0 ? '#b5a2ff' : '#91b0ff'}
            opacity={index % 3 === 0 ? 0.95 : 0.55}
          />
        ))}
        {[[106, 275], [362, 224], [414, 126], [176, 152], [295, 311]].map(([x, y], index) => (
          <g key={index} fill={index % 2 ? '#e5a4ff' : '#a9baff'}>
            <circle cx={x} cy={y} r="6" filter={`url(#${id}-glow)`} />
            <circle cx={x} cy={y} r="2.5" fill="#f4e6ff" />
          </g>
        ))}
        <g fill="none" stroke="#b6a7ed" strokeOpacity=".43">
          <path d="M60 110V72H98M437 72h38v38M60 298v38h38m339 0h38v-38" />
          <path d="M58 173h8m-4-4v8m409 43h8m-4-4v8M263 34h8m-4-4v8" />
        </g>
      </svg>
      <div className="absolute inset-x-[11%] bottom-[4%] flex justify-between gap-2 font-mono text-[12px] tracking-widest text-slate-300">
        <span>FIG 01</span>
        <span>NEURAL NETWORK</span>
      </div>
    </figure>
  );
}

const tuffyFacets = [
  ['101,40 134,69 125,89 110,75', '#a4b5dd'],
  ['106,54 126,73 121,79 112,71', '#3b4666'],
  ['234,31 229,72 207,91 214,60', '#dae4ff'],
  ['229,47 224,69 213,79 218,62', '#485676'],
  ['126,81 151,95 167,115 132,108 111,96', '#788cb9'],
  ['113,100 134,111 142,135 115,123 120,115 104,118', '#b6c6e8'],
  ['119,125 144,137 156,153 126,147 134,139 116,142', '#7182a8'],
  ['212,81 225,75 231,91 211,118 192,122', '#f0f3fe'],
  ['224,99 231,109 219,139 203,146 211,126', '#8f9ec4'],
  ['151,98 174,110 202,96 192,123 164,130', '#d7e2fa'],
  ['153,165 173,173 168,194 151,187', '#8a9bc2'],
  ['184,173 199,160 203,190 179,199 168,194', '#c7d3ec'],
] as const;

function GeometricTuffy() {
  return (
    <g strokeLinejoin="round" className="drop-shadow-[0_3px_8px_#f2758a66]">
      <path
        d="m96 30 44 34 24 7 36-12 39-40 2 37-6 20 8-3-6 26 5-2-5 29-8 17-6-7-6 18-13 12 6 20-4 15-14-3-10 9-11-5-8 5-10-7-8 2-6-16 3-19-12-13-12-4 4-7-12-3 1-9-12-9 2-10-10-13 4-7-7-18 4-1Z"
        fill="#141725"
        stroke="#aebadf"
        strokeWidth="1.5"
      />
      {tuffyFacets.map(([points, fill]) => (
        <polygon key={points} points={points} fill={fill} stroke="#21283e" strokeWidth=".8" />
      ))}
      <path d="m122 91 19 7 16 17-16-3-12-9Zm91-3-7 17-20 12 5-12Z" fill="#161b2c" />
      <path d="m134 100 13 8-8-1Zm65 3 9-7-5 9-8 4Z" fill="#fff" />
      <path d="m150 151 15-14 30 1 7 14 1 16-13 24-23 5-15-13-5-19Z" fill="#151722" stroke="#4d5571" strokeWidth="2.5" />
      <path d="m156 178 11 6 6-10 12 2 8-7-5 15-15 8-11-5Z" fill="#dc243d" />
      <path d="m154 170 7 10 4-12Zm35-6 6 10 4-14Zm-31 19 7 7 4-3 5 4 5-5 4 2 7-6-5 12-17 3-11-7Z" fill="#f7f7ff" />
      <path d="m143 132 16-14 22-6 24 5 15 16-1 14-9 10-19 2-14-3-15 11-17-4-7-12Z" fill="#eff3ff" stroke="#171c2c" strokeWidth="3" />
      <path d="m145 144 15-14 25-8-24 15-7 17-8 6-5-10Zm49 6 17-6 8-10-1 13-8 10-18 2-15-3Z" fill="#acbbde" />
      <path d="m170 133 11-7 22-2 10 6-1 7-12 5-12 1-6 6-12-3-4-6Z" fill="#161a29" />
      <path d="m178 133 19-6 9 3-15 1-10 5Z" fill="#f6f7ff" />
      <path d="m152 146 5-3-2 6Zm5 6 5-4-1 6Zm51-5 5-3-2 6Z" fill="#495674" />
      <g transform="rotate(11 170 61)" stroke="#171925" strokeWidth="2.5">
        <path d="m119 49 20-13 17-5 38 0 20 8 8 11-11 13-72 3Z" fill="#da2339" />
        <path d="m122 48 23 4 45 1 26-8 6 5-10 15-67 5-26-12Z" fill="#7c1529" />
        <path d="m120 52 26 9 39 1 28-7 9-5-7 29-15 12-25 7-28-8-15-12Z" fill="#cc0025" />
        <path d="m125 57 23 9 40 1 26-8-5 17-9 9-23 6-28-7-13-10Z" fill="#da1932" stroke="none" />
        <path d="m161 32 6-6 10-2 11 3 4 6-6 4-15 1Z" fill="#f34a54" />
        <path d="m130 49 18-10 9-2m35 3 12 4" fill="none" stroke="#ff6872" strokeWidth="1.5" strokeLinecap="round" />
        <text
          x="174"
          y="80"
          textAnchor="middle"
          fill="#fff"
          stroke="none"
          fontSize="16"
          fontWeight="900"
          fontFamily="system-ui, sans-serif"
          letterSpacing=".25"
        >
          NC STATE
        </text>
      </g>
    </g>
  );
}

export function ProjectArtwork({
  group,
  animated = false,
  howl = 0,
}: {
  group: ProjectGroupId;
  animated?: boolean;
  howl?: number;
}) {
  const reduced = useReducedMotion();
  const play = animated && !reduced;
  const id = useId();
  const school = group === 'school';
  const tip = howl > 0 && !reduced;
  const howlDelay = animated && howl === 1 ? 0.18 : 0;

  return (
    <svg
      aria-hidden="true"
      data-testid={school ? 'tuffy-wolf-artwork' : 'personal-splash-artwork'}
      viewBox="0 0 340 220"
      className="block h-full w-full overflow-visible"
    >
      <defs>
        <radialGradient id={`${id}-disc`}>
          <stop stopColor={school ? '#72434f' : '#632773'} stopOpacity=".63" />
          <stop offset="1" stopColor={school ? '#192b53' : '#3c1e57'} stopOpacity=".15" />
        </radialGradient>
        <linearGradient id={`${id}-splash`} x1="0%" y1="100%" x2="90%" y2="15%">
          <stop stopColor="#7077fd" />
          <stop offset=".48" stopColor="#b56cf6" />
          <stop offset="1" stopColor="#fbaae7" />
        </linearGradient>
      </defs>
      <circle cx="170" cy="110" r="81" fill={`url(#${id}-disc)`} stroke={school ? '#789feb' : '#c977d9'} strokeOpacity=".42" />
      <circle cx="170" cy="110" r="96" fill="none" stroke={school ? '#789feb' : '#c977d9'} strokeOpacity=".27" strokeDasharray="2 5" />
      <path d="M38 110H302M170 9V211" stroke={school ? '#9bb8ff' : '#ed9bea'} strokeOpacity=".18" strokeDasharray="3 5" />
      {[[64, 73], [96, 187], [251, 166], [281, 74], [232, 44]].map(([x, y], index) => (
        <path key={index} d={`M${x - 4} ${y}h8m-4-4v8`} stroke={school ? '#abd0ff' : '#f4b1eb'} opacity=".67" />
      ))}
      {school ? (
        <>
          {play && (
            <motion.circle
              cx="170"
              cy="110"
              r="94"
              fill="none"
              stroke="#a1c4ff"
              initial={{ scale: 0.43, opacity: 0.8 }}
              animate={{ scale: 1.23, opacity: 0 }}
              transition={{ duration: 1.25, ease: 'easeOut' }}
              style={{ transformOrigin: '50% 50%', transformBox: 'fill-box' }}
            />
          )}
          <motion.g
            initial={play ? { opacity: 0.18, y: 19, scale: 0.88 } : false}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'center', transformBox: 'fill-box' }}
          >
            <motion.g
              key={howl}
              initial={tip ? { rotate: 0, y: 0 } : false}
              animate={
                tip
                  ? { rotate: [0, 10, -29, -26, -29, 4, 0], y: [0, 4, -7, -5, -7, 0, 0] }
                  : { rotate: 0, y: 0 }
              }
              transition={{ delay: howlDelay, duration: 1.25, times: [0, 0.14, 0.35, 0.5, 0.63, 0.9, 1], ease: 'easeInOut' }}
              style={{ transformOrigin: '50% 73%', transformBox: 'fill-box' }}
            >
              <GeometricTuffy />
            </motion.g>
          </motion.g>
          {howl > 0 && (
            <g key={`waves-${howl}`} fill="none" stroke="#ffadb7" strokeWidth="2.5" strokeLinecap="round">
              {['M221 94Q230 100 229 111', 'M232 83Q247 93 246 110', 'M245 72Q265 84 264 109'].map((path, index) => (
                <motion.path
                  key={path}
                  d={path}
                  initial={reduced ? { opacity: 1 } : { pathLength: 0, opacity: 0 }}
                  animate={reduced ? { opacity: [1, 1, 0] } : { pathLength: [0, 1, 1], opacity: [0, 1, 0] }}
                  transition={{
                    delay: reduced ? 0 : howlDelay + 0.28 + index * 0.085,
                    duration: reduced ? 0.85 : 0.66,
                    times: [0, 0.36, 1],
                  }}
                />
              ))}
            </g>
          )}
        </>
      ) : (
        <>
          <motion.g
            initial={play ? { scale: 0.2, opacity: 0.15, rotate: -23 } : false}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.76, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'center', transformBox: 'fill-box' }}
          >
            <path
              d="M148 131C128 119 97 127 76 109C99 113 118 108 123 99C130 87 108 73 109 59C126 74 146 73 153 61C160 48 157 42 157 30C175 43 171 68 186 75C202 82 223 72 244 57C241 77 223 88 225 102C227 114 245 122 271 121C253 135 231 126 215 137C201 146 212 163 227 181C206 179 191 165 177 169C165 173 163 189 157 199C150 181 151 164 137 158C122 151 107 169 87 170C103 151 127 144 148 131Z"
              fill={`url(#${id}-splash)`}
              stroke="#df9bff"
              strokeWidth="1"
            />
            <path
              d="M111 147C150 136 149 114 166 99C185 81 206 107 236 80C228 100 205 108 189 117C170 128 171 153 157 175C160 144 147 141 111 147Z"
              fill="#fbd3ff"
              fillOpacity=".39"
            />
            <path
              d="M117 82C138 102 145 104 164 92C183 80 198 96 211 93M116 151C148 134 156 144 174 127C184 117 196 119 209 118"
              fill="none"
              stroke="#ffe1ff"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity=".72"
            />
          </motion.g>
          {[[82, 85, 4], [100, 57, 3], [190, 42, 5], [256, 89, 6], [266, 146, 4], [239, 166, 3], [201, 188, 5], [116, 182, 4], [73, 140, 3]].map(
            ([x, y, r], index) => (
              <motion.circle
                key={index}
                cx={x}
                cy={y}
                r={r}
                fill={index % 2 ? '#e89bff' : '#bb9dff'}
                initial={play ? { x: (170 - x) * 0.7, y: (110 - y) * 0.7, opacity: 0 } : false}
                animate={{ x: 0, y: 0, opacity: 1 }}
                transition={{ delay: 0.06 + index * 0.019, duration: 0.58, ease: 'easeOut' }}
              />
            )
          )}
        </>
      )}
    </svg>
  );
}

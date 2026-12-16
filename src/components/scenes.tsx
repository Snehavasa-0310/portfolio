import type { LineId } from "@/data/portfolio";

// Flat illustrations for the project stories, drawn in a 260 x 210 box.
const ink = "#111214";
const white = "#ffffff";
const grey = "#c9cbd0";
const red = "#d2311a";
const blue = "#0a5bd3";
const violet = "#7427b8";
const yellow = "#f5b800";

const stroke = {
  fill: "none",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Person({
  x,
  y,
  s = 1,
  shirt = ink,
  skin = "#e8b48c",
  hair = ink,
}: {
  x: number;
  y: number;
  s?: number;
  shirt?: string;
  skin?: string;
  hair?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-27 48c0-20 11-31 27-31s27 11 27 31z" fill={shirt} />
      <path d="M-6 10h12v10c0 7-12 7-12 0z" fill={skin} />
      <circle cy={-1} r={15} fill={skin} />
      <path d="M-16 0c-2-24 34-24 32 0-5-2-8-6-9-10-5 6-14 9-23 10z" fill={hair} />
    </g>
  );
}

/** A sheet of paper with a folded corner and text lines. */
function Sheet({
  x,
  y,
  w = 84,
  h = 108,
  tag,
  color = ink,
  lines = 4,
  tilt = 0,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  tag?: string;
  color?: string;
  lines?: number;
  tilt?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt} ${w / 2} ${h / 2})`}>
      <path
        d={`M8 5h${w - 22}l20 20v${h - 22}a8 8 0 0 1-8 8h-${w - 10}a8 8 0 0 1-8-8v-${h - 10}a8 8 0 0 1 8-8z`}
        fill="#000"
        opacity={0.22}
        transform="translate(0 2)"
      />
      <path
        d={`M8 0h${w - 28}l20 20v${h - 28}a8 8 0 0 1-8 8h-${w - 16}a8 8 0 0 1-8-8v-${h - 16}a8 8 0 0 1 8-8z`}
        fill={white}
      />
      <path d={`M${w - 20} 0v12a8 8 0 0 0 8 8h12z`} fill={grey} />
      {tag && (
        <>
          <rect x={10} y={12} width={tag.length * 10 + 12} height={20} rx={5} fill={color} />
          <text
            x={16 + tag.length * 5}
            y={27}
            textAnchor="middle"
            fontSize={14}
            fontWeight={700}
            fill={white}
          >
            {tag}
          </text>
        </>
      )}
      {Array.from({ length: lines }, (_, i) => (
        <rect
          key={i}
          x={10}
          y={44 + i * 14}
          width={i === lines - 1 ? (w - 20) * 0.6 : w - 20}
          height={6}
          rx={3}
          fill={grey}
        />
      ))}
    </g>
  );
}

function Phone({ x, y, children }: { x: number; y: number; children: React.ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={4} y={6} width={92} height={166} rx={17} fill="#000" opacity={0.22} />
      <rect width={92} height={166} rx={17} fill={ink} />
      <rect x={6} y={6} width={80} height={154} rx={12} fill={white} />
      <rect x={32} y={11} width={28} height={6} rx={3} fill={ink} />
      {children}
    </g>
  );
}

function Tick({
  x,
  y,
  r = 20,
  bg = ink,
  fg = white,
}: {
  x: number;
  y: number;
  r?: number;
  bg?: string;
  fg?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 20})`}>
      <circle r={20} fill={bg} />
      <path d="M-9 1l6 7L10-7" {...stroke} stroke={fg} strokeWidth={5} />
    </g>
  );
}

function Padlock({
  x,
  y,
  s = 1,
  body = yellow,
}: {
  x: number;
  y: number;
  s?: number;
  body?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-12-4v-10a12 12 0 0 1 24 0v10" {...stroke} stroke={ink} strokeWidth={6} />
      <rect x={-20} y={-6} width={40} height={32} rx={7} fill={body} />
      <circle cy={7} r={4.5} fill={ink} />
      <rect x={-2} y={8} width={4} height={9} rx={2} fill={ink} />
    </g>
  );
}

function Office({
  x,
  y,
  w,
  h,
  fill,
  windows = ink,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
  windows?: string;
}) {
  const rows = Math.floor((h - 34) / 20);
  return (
    <g transform={`translate(${x} ${y - h})`}>
      <rect width={w} height={h} rx={5} fill={fill} />
      <rect x={w - 9} width={9} height={h} rx={4} fill="#000" opacity={0.14} />
      {Array.from({ length: rows * 2 }, (_, i) => (
        <rect
          key={i}
          x={10 + (i % 2) * (w / 2 - 4)}
          y={12 + Math.floor(i / 2) * 20}
          width={w / 2 - 16}
          height={10}
          rx={2}
          fill={windows}
        />
      ))}
      <rect x={w / 2 - 7} y={h - 20} width={14} height={20} rx={2} fill={windows} />
    </g>
  );
}

function Hospital({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect y={24} width={74} height={72} rx={5} fill={white} />
      <rect x={17} width={40} height={96} rx={5} fill={white} />
      <rect x={65} y={24} width={9} height={72} rx={4} fill="#000" opacity={0.14} />
      <path d="M37 10v22M26 21h22" {...stroke} stroke={red} strokeWidth={8} strokeLinecap="butt" />
      {[6, 56].map((wx) =>
        [40, 60].map((wy) => (
          <rect key={`${wx}${wy}`} x={wx} y={wy} width={10} height={11} rx={2} fill={blue} />
        )),
      )}
      <rect x={29} y={70} width={16} height={26} rx={2} fill={ink} />
    </g>
  );
}

// FlowDesk ---------------------------------------------------------------

const RequestIn = () => (
  <>
    <Person x={66} y={92} s={1.75} shirt={blue} />
    <Sheet x={124} y={42} w={114} h={122} tag="Request" color={red} lines={5} tilt={7} />
  </>
);

const AccessCheck = () => (
  <>
    <rect x={14} y={176} width={232} height={8} rx={4} fill={ink} />
    <g opacity={0.45}>
      <Office x={24} y={176} w={54} h={86} fill={white} />
      <Office x={182} y={176} w={54} h={74} fill={white} />
    </g>
    <rect
      x={88}
      y={22}
      width={84}
      height={166}
      rx={16}
      fill="none"
      stroke={yellow}
      strokeWidth={6}
    />
    <Office x={101} y={176} w={58} h={116} fill={white} />
    <Padlock x={130} y={34} s={1.05} />
  </>
);

const Routing = () => (
  <>
    <path
      d="M86 105h36M122 105c34 0 20-62 62-62M122 105c34 0 20 62 62 62"
      {...stroke}
      stroke={white}
      strokeWidth={6}
      opacity={0.5}
    />
    <path d="M86 105h94" {...stroke} stroke={yellow} strokeWidth={8} />
    <Sheet x={20} y={58} w={70} h={92} lines={3} tag="Req" color={red} />
    <g opacity={0.55}>
      <Person x={208} y={30} s={0.82} shirt={white} />
      <Person x={208} y={158} s={0.82} shirt={white} hair="#6b3f1f" />
    </g>
    <circle cx={208} cy={105} r={34} fill={yellow} />
    <Person x={208} y={97} s={0.86} shirt={blue} skin="#b97a4e" />
    <circle cx={128} cy={105} r={19} fill={white} stroke={ink} strokeWidth={5} />
    <path d="M128 95v10l7 5" {...stroke} stroke={ink} strokeWidth={4} />
  </>
);

const Approved = () => (
  <>
    <Sheet x={74} y={22} w={112} h={154} tag="Request" color={red} lines={7} />
    <Tick x={178} y={142} r={42} bg={yellow} fg={ink} />
  </>
);

// EvitalRx ---------------------------------------------------------------

const qr = ["1110111", "1010101", "1110111", "0001010", "1110110", "1010011", "1110101"];

const ScanQr = () => (
  <>
    <Phone x={84} y={22}>
      {qr.flatMap((row, r) =>
        [...row].map((c, i) =>
          c === "1" ? (
            <rect
              key={`${r}${i}`}
              x={18 + i * 8}
              y={48 + r * 8}
              width={8.4}
              height={8.4}
              fill={ink}
            />
          ) : null,
        ),
      )}
      <rect x={14} y={122} width={64} height={20} rx={10} fill={blue} />
      <rect x={28} y={129} width={36} height={6} rx={3} fill={white} />
    </Phone>
    <path
      d="M62 74V56a10 10 0 0 1 10-10h4M198 74V56a10 10 0 0 0-10-10h-4M62 128v18a10 10 0 0 0 10 10h4M198 128v18a10 10 0 0 1-10 10h-4"
      {...stroke}
      stroke={yellow}
      strokeWidth={7}
    />
  </>
);

const Verify = () => (
  <>
    <rect x={24} y={40} width={212} height={62} rx={14} fill={white} />
    {["4", "8", "2", "6"].map((n, i) => (
      <g key={n}>
        <rect
          x={38 + i * 48}
          y={51}
          width={40}
          height={40}
          rx={8}
          fill="#e6eefb"
          stroke={blue}
          strokeWidth={3}
        />
        <text x={58 + i * 48} y={80} textAnchor="middle" fontSize={25} fontWeight={700} fill={ink}>
          {n}
        </text>
      </g>
    ))}
    <circle cx={104} cy={146} r={33} fill={white} />
    <path
      d="M88 154c-3-24 5-32 16-32s18 9 16 30M96 160c-3-20 0-29 8-29s10 9 8 31M104 141v24"
      {...stroke}
      stroke={ink}
      strokeWidth={4}
    />
    <Tick x={166} y={146} r={26} bg={yellow} fg={ink} />
  </>
);

const HealthId = () => (
  <g transform="rotate(-5 130 105)">
    <rect x={29} y={47} width={208} height={128} rx={16} fill="#000" opacity={0.22} />
    <rect x={25} y={40} width={208} height={128} rx={16} fill={white} />
    <path d="M25 72V56a16 16 0 0 1 16-16h176a16 16 0 0 1 16 16v16z" fill={yellow} />
    <text x={41} y={63} fontSize={17} fontWeight={700} fill={ink}>
      ABHA health ID
    </text>
    <rect x={41} y={86} width={58} height={66} rx={8} fill="#dbe7fb" />
    <clipPath id="id-photo">
      <rect x={41} y={86} width={58} height={66} rx={8} />
    </clipPath>
    <g clipPath="url(#id-photo)">
      <Person x={70} y={112} s={1.05} shirt={blue} />
    </g>
    <rect x={114} y={92} width={96} height={9} rx={4.5} fill={ink} />
    <rect x={114} y={111} width={72} height={7} rx={3.5} fill={grey} />
    <rect x={114} y={126} width={86} height={7} rx={3.5} fill={grey} />
    <rect x={114} y={141} width={48} height={7} rx={3.5} fill={grey} />
  </g>
);

const SafeRecords = () => (
  <>
    <rect x={10} y={162} width={240} height={8} rx={4} fill={ink} />
    <Hospital x={16} y={66} />
    <Hospital x={170} y={66} />
    <path
      d="M96 112h68"
      stroke={white}
      strokeWidth={6}
      strokeDasharray="3 12"
      strokeLinecap="round"
    />
    <Sheet x={107} y={26} w={46} h={56} lines={1} />
    <Padlock x={130} y={106} s={1.25} />
  </>
);

// MediAssist -------------------------------------------------------------

const Upload = () => (
  <>
    <Sheet x={34} y={50} w={84} h={112} tag="PDF" color={red} tilt={-10} />
    <Sheet x={142} y={50} w={84} h={112} tag="DOCX" color={blue} tilt={10} />
    <Sheet x={85} y={34} w={90} h={122} tag="PDF" color={red} lines={5} />
    <circle cx={130} cy={164} r={27} fill={yellow} />
    <path d="M130 177v-25M119 162l11-11 11 11" {...stroke} stroke={ink} strokeWidth={6} />
  </>
);

const dots: [number, number, string][] = [
  [170, 56, yellow],
  [186, 72, yellow],
  [160, 78, yellow],
  [214, 50, white],
  [228, 70, white],
  [214, 118, red],
  [230, 134, red],
  [208, 142, red],
  [164, 136, white],
  [178, 156, white],
];

const Index = () => (
  <>
    {[yellow, white, red, white].map((c, i) => (
      <g key={i} transform={`translate(24 ${30 + i * 39})`}>
        <rect width={82} height={32} rx={7} fill={white} />
        <rect width={10} height={32} rx={5} fill={c === white ? grey : c} />
        <rect x={20} y={8} width={52} height={6} rx={3} fill={grey} />
        <rect x={20} y={19} width={36} height={6} rx={3} fill={grey} />
      </g>
    ))}
    <path d="M116 105h18M127 97l8 8-8 8" {...stroke} stroke={white} strokeWidth={5} />
    <rect x={146} y={30} width={98} height={150} rx={14} fill={ink} />
    <path
      d="M170 56l16 16-26 6zM214 118l16 16-22 8zM214 50l14 20M164 136l14 20"
      {...stroke}
      stroke={white}
      strokeWidth={2}
      opacity={0.5}
    />
    {dots.map(([x, y, c]) => (
      <circle key={`${x}${y}`} cx={x} cy={y} r={6.5} fill={c} />
    ))}
  </>
);

const Find = () => (
  <>
    <Sheet x={54} y={24} w={122} h={158} lines={8} tag="PDF" color={red} />
    <rect x={60} y={91} width={110} height={18} rx={5} fill={yellow} />
    <rect x={66} y={97} width={84} height={6} rx={3} fill={ink} />
    <path d="M186 140l34 36" {...stroke} stroke={ink} strokeWidth={15} />
    <circle cx={160} cy={110} r={39} fill={white} opacity={0.35} />
    <circle cx={160} cy={110} r={39} fill="none" stroke={ink} strokeWidth={9} />
  </>
);

const Answer = () => (
  <>
    <path
      d="M118 20h112a14 14 0 0 1 14 14v20a14 14 0 0 1-14 14H118a14 14 0 0 1-14-14V34a14 14 0 0 1 14-14z"
      fill={yellow}
    />
    <path d="M222 62l18 18-2-26z" fill={yellow} />
    <text x={174} y={51} textAnchor="middle" fontSize={18} fontWeight={700} fill={ink}>
      Is it safe?
    </text>
    <path
      d="M32 84h158a16 16 0 0 1 16 16v72a16 16 0 0 1-16 16H32a16 16 0 0 1-16-16v-72a16 16 0 0 1 16-16z"
      fill={white}
    />
    <path d="M22 176l-8 24 26-14z" fill={white} />
    <rect x={32} y={101} width={152} height={8} rx={4} fill={ink} />
    <rect x={32} y={118} width={136} height={8} rx={4} fill={ink} />
    <rect x={32} y={135} width={92} height={8} rx={4} fill={ink} />
    {["1", "2", "3"].map((n, i) => (
      <g key={n}>
        <rect x={32 + i * 34} y={153} width={27} height={24} rx={6} fill={violet} />
        <text
          x={45.5 + i * 34}
          y={171}
          textAnchor="middle"
          fontSize={16}
          fontWeight={700}
          fill={white}
        >
          {n}
        </text>
      </g>
    ))}
  </>
);

// AI Support Desk ----------------------------------------------------------

const Ticket = () => (
  <>
    <Person x={62} y={100} s={1.65} shirt={red} skin="#b97a4e" />
    <path
      d="M128 36h94a14 14 0 0 1 14 14v62a14 14 0 0 1-14 14h-64l-24 20 2-22a14 14 0 0 1-22-12V50a14 14 0 0 1 14-14z"
      fill={white}
    />
    <path d="M164 70c0-20 28-19 28-2 0 11-14 11-14 22" {...stroke} stroke={ink} strokeWidth={8} />
    <circle cx={178} cy={105} r={5.5} fill={ink} />
  </>
);

const AgentLookup = () => (
  <>
    <path
      d="M130 108L48 52M130 108l82-56M130 108L48 164M130 108l82 56"
      {...stroke}
      stroke={ink}
      strokeWidth={4}
      strokeDasharray="2 9"
    />
    <rect x={84} y={66} width={92} height={78} rx={20} fill={ink} />
    <path d="M130 66V50" {...stroke} stroke={ink} strokeWidth={6} />
    <circle cx={130} cy={46} r={8} fill={red} />
    <rect x={96} y={82} width={68} height={44} rx={13} fill={white} />
    <circle cx={115} cy={101} r={6.5} fill={ink} />
    <circle cx={145} cy={101} r={6.5} fill={ink} />
    <path d="M121 114c5 4 13 4 18 0" {...stroke} stroke={ink} strokeWidth={3.5} />
    {/* tickets, articles, orders, escalation */}
    {(
      [
        [42, 46],
        [218, 46],
        [42, 164],
        [218, 164],
      ] as const
    ).map(([x, y]) => (
      <circle key={`${x}${y}`} cx={x} cy={y} r={28} fill={white} />
    ))}
    <path d="M26 37h32v6a4 4 0 0 0 0 8v6H26v-6a4 4 0 0 0 0-8z" fill={red} />
    <path
      d="M218 36c-5-4-11-4-17-3v25c6-1 12-1 17 3 5-4 11-4 17-3V33c-6-1-12-1-17 3z"
      fill={blue}
    />
    <path d="M218 37v23" stroke={white} strokeWidth={3} />
    <path d="M27 156l15-8 15 8v17l-15 8-15-8z" fill={violet} />
    <path d="M27 156l15 8 15-8M42 164v17" {...stroke} stroke={white} strokeWidth={2.5} />
    <path d="M218 178v-26M207 162l11-11 11 11" {...stroke} stroke={ink} strokeWidth={6} />
  </>
);

const HumanApproves = () => (
  <>
    <rect x={24} y={28} width={146} height={150} rx={14} fill={white} />
    <text x={40} y={56} fontSize={18} fontWeight={700} fill={ink}>
      Draft reply
    </text>
    {[70, 85, 100].map((y, i) => (
      <rect key={y} x={40} y={y} width={i === 2 ? 68 : 112} height={7} rx={3.5} fill={grey} />
    ))}
    <rect x={40} y={126} width={112} height={36} rx={18} fill={blue} />
    <text x={96} y={150} textAnchor="middle" fontSize={17} fontWeight={700} fill={white}>
      Approve
    </text>
    <Person x={206} y={88} s={1.5} shirt={ink} hair="#6b3f1f" />
    <path
      d="M138 144l8 36 9-10 13 4z"
      fill={ink}
      stroke={white}
      strokeWidth={3.5}
      strokeLinejoin="round"
    />
  </>
);

const ReplySent = () => (
  <>
    <path
      d="M22 172c40 14 78-2 78-28s-34-24-32 0 44 18 64-6"
      {...stroke}
      stroke={ink}
      strokeWidth={4}
      strokeDasharray="2 10"
    />
    <path d="M232 30L92 92l44 18z" fill={white} />
    <path d="M232 30l-96 80 10 46z" fill={grey} />
    <path d="M232 30l-86 126 18-34 34 14z" fill={white} />
    <Tick x={206} y={166} r={24} bg={blue} />
  </>
);

// Activity Recognition -------------------------------------------------------

const wave = "c8 0 8-30 16-30s8 58 16 58 8-72 16-72 8 62 16 62 8-34 16-34 8 16 16 16";

const PhoneMotion = () => (
  <>
    <g transform="rotate(12 130 105)">
      <Phone x={84} y={22}>
        {[red, blue, violet].map((c, i) => (
          <path
            key={c}
            d={`M14 ${50 + i * 36}c6 0 6-12 11-12s5 24 11 24 5-28 11-28 5 24 11 24 6-8 20-8`}
            {...stroke}
            stroke={c}
            strokeWidth={4.5}
          />
        ))}
      </Phone>
    </g>
    <path
      d="M58 66c-12 22-14 46-6 72M36 56c-16 30-18 62-6 94M204 66c12 22 12 48 2 74M226 56c14 30 14 64 0 96"
      {...stroke}
      stroke={yellow}
      strokeWidth={7}
    />
  </>
);

const SliceSignal = () => (
  <>
    <rect x={16} y={34} width={228} height={142} rx={14} fill={white} />
    <path d={`M28 106${wave}${wave.slice(0)}`} {...stroke} stroke={blue} strokeWidth={5} />
    <rect x={92} y={24} width={76} height={162} rx={10} fill={yellow} opacity={0.45} />
    <rect x={92} y={24} width={76} height={162} rx={10} fill="none" stroke={ink} strokeWidth={5} />
    <path
      d="M44 166h30M66 158l8 8-8 8M186 166h30M208 158l8 8-8 8"
      {...stroke}
      stroke={ink}
      strokeWidth={4}
    />
  </>
);

const Tree = ({ x, pick }: { x: number; pick: 0 | 1 }) => (
  <g transform={`translate(${x} 30)`}>
    <path
      d="M36 12L16 48M36 12l20 36M16 48L6 84M16 48l10 36M56 48L46 84M56 48l10 36"
      {...stroke}
      stroke={white}
      strokeWidth={4}
      opacity={0.6}
    />
    <path
      d={pick ? "M36 12l20 36-10 36" : "M36 12L16 48l10 36"}
      {...stroke}
      stroke={yellow}
      strokeWidth={6}
    />
    <circle cx={36} cy={12} r={10} fill={white} />
    <circle cx={16} cy={48} r={8} fill={white} />
    <circle cx={56} cy={48} r={8} fill={white} />
    {[6, 26, 46, 66].map((lx) => (
      <circle key={lx} cx={lx} cy={84} r={7} fill={lx === (pick ? 46 : 26) ? yellow : white} />
    ))}
  </g>
);

const ForestVote = () => (
  <>
    <Tree x={12} pick={0} />
    <Tree x={94} pick={1} />
    <Tree x={176} pick={0} />
    <path
      d="M38 132c0 24 60 8 78 24M140 132v16M202 132c0 24-34 8-54 24"
      {...stroke}
      stroke={yellow}
      strokeWidth={5}
    />
    <Tick x={132} y={170} r={24} bg={yellow} fg={ink} />
  </>
);

const Named = () => (
  <>
    <circle cx={130} cy={102} r={82} fill={yellow} />
    <path d="M52 172h156" {...stroke} stroke={ink} strokeWidth={7} />
    <circle cx={146} cy={48} r={16} fill={ink} />
    <path d="M138 76l-14 42" {...stroke} stroke={ink} strokeWidth={22} />
    <path d="M140 78l24 20 22-8M134 76l-30 8-12 24" {...stroke} stroke={ink} strokeWidth={10} />
    <path d="M128 120l26 18-4 30M120 120l-12 26-30 6" {...stroke} stroke={ink} strokeWidth={12} />
    <path d="M28 76h38M18 100h34M30 124h30" {...stroke} stroke={white} strokeWidth={6} />
  </>
);

type Scene = () => React.ReactNode;

export const scenes: Record<LineId, [Scene, Scene, Scene, Scene]> = {
  F: [RequestIn, AccessCheck, Routing, Approved],
  E: [ScanQr, Verify, HealthId, SafeRecords],
  M: [Upload, Index, Find, Answer],
  S: [Ticket, AgentLookup, HumanApproves, ReplySent],
  H: [PhoneMotion, SliceSignal, ForestVote, Named],
};

import type { LineId } from "@/data/portfolio";

// One picture per step, drawn in a 320 x 240 box on a tinted ground.
// Colors come from the `data-project` attribute on a parent (see globals.css).
// They share a small kit of parts so every project looks like one family.
const ink = "#1d1d1f";
const grey = "#c9cbd0";
const pale = "#f2f3f6";
const main = "var(--accent)";
const sky = "var(--accent-soft)";
const mid = "var(--accent-mid)";
const round = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;

type Box = { x: number; y: number; w: number; h: number };

const Card = ({ x, y, w, h, r = 14, fill = "#fff" }: Box & { r?: number; fill?: string }) => (
  <>
    <rect x={x} y={y + 5} width={w} height={h} rx={r} fill="var(--shade)" />
    <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} />
  </>
);
const Bar = ({
  x,
  y,
  w,
  h = 7,
  c = grey,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  c?: string;
}) => <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={c} />;
const Words = ({
  x,
  y,
  children,
  size = 14,
  c = ink,
  bold = false,
  mid: center = false,
}: {
  x: number;
  y: number;
  children: string;
  size?: number;
  c?: string;
  bold?: boolean;
  mid?: boolean;
}) => (
  <text
    x={x}
    y={y}
    fontSize={size}
    fontWeight={bold ? 600 : 400}
    fill={c}
    textAnchor={center ? "middle" : "start"}
  >
    {children}
  </text>
);
const Button = ({
  x,
  y,
  w,
  children,
  on = true,
}: {
  x: number;
  y: number;
  w: number;
  children: string;
  on?: boolean;
}) => (
  <>
    <rect x={x} y={y} width={w} height={32} rx={16} fill={on ? main : "#e6e7eb"} />
    <Words x={x + w / 2} y={y + 21} bold mid c={on ? "#fff" : ink}>
      {children}
    </Words>
  </>
);
const Tick = ({ x, y, r = 10, c = main }: { x: number; y: number; r?: number; c?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 10})`}>
    <circle r={10} fill={c} />
    <path d="M-4.5 0.5l3 3.5 6-7" {...round} stroke="#fff" strokeWidth={2.4} />
  </g>
);
const Lock = ({ x, y, s = 1, c = main }: { x: number; y: number; s?: number; c?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-7-3v-6a7 7 0 0 1 14 0v6" {...round} stroke={c} strokeWidth={3.4} />
    <rect x={-12} y={-4} width={24} height={19} rx={5} fill={c} />
    <circle cy={5.5} r={2.8} fill="#fff" />
  </g>
);
const Face = ({ x, y, r = 18, on = false }: { x: number; y: number; r?: number; on?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 18})`}>
    <circle r={18} fill={on ? main : "#dfe2e8"} />
    <circle cy={-4} r={6} fill={on ? "#fff" : "#8d929c"} />
    <path d="M-11 12c1-13 21-13 22 0a18 18 0 0 1-22 0z" fill={on ? "#fff" : "#8d929c"} />
  </g>
);
const Phone = ({ x, y, children }: { x: number; y: number; children: React.ReactNode }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={5} width={104} height={196} rx={20} fill="var(--shade)" />
    <rect width={104} height={196} rx={20} fill={ink} stroke="#8f9bb8" strokeWidth={1.5} />
    <rect x={5} y={5} width={94} height={186} rx={16} fill="#fff" />
    <rect x={37} y={11} width={30} height={7} rx={3.5} fill={ink} />
    {children}
  </g>
);
const Pointer = ({ x, y }: { x: number; y: number }) => (
  <path
    transform={`translate(${x} ${y})`}
    d="M0 0l6 25 6.500-8 10 2z"
    fill={ink}
    stroke="#fff"
    strokeWidth={2.5}
    strokeLinejoin="round"
  />
);
const Page = ({ x, y, w = 60, h = 76 }: { x: number; y: number; w?: number; h?: number }) => (
  <>
    <Card x={x} y={y} w={w} h={h} r={8} />
    {Array.from({ length: Math.floor((h - 18) / 12) }, (_, i) => (
      <Bar
        key={i}
        x={x + 10}
        y={y + 12 + i * 12}
        w={i % 3 === 2 ? (w - 20) * 0.6 : w - 20}
        h={5}
        c={i ? grey : mid}
      />
    ))}
  </>
);
const Arrow = ({ d }: { d: string }) => <path d={d} {...round} stroke={mid} strokeWidth={3.5} />;

// FlowDesk
const RequestForm = () => (
  <>
    <Card x={58} y={24} w={204} h={192} />
    <Words x={78} y={54} size={17} bold>
      New request
    </Words>
    {["What do you need?", "Why?"].map((t, i) => (
      <g key={t}>
        <Words x={78} y={78 + i * 48} size={12} c="#6e6e73">
          {t}
        </Words>
        <rect x={78} y={84 + i * 48} width={164} height={26} rx={7} fill={pale} />
        <Bar x={88} y={93.5 + i * 48} w={i ? 122 : 94} c={ink} />
      </g>
    ))}
    <Button x={78} y={172} w={164}>
      Send
    </Button>
    <Pointer x={206} y={188} />
  </>
);
const Access = () => (
  <>
    <Card x={28} y={30} w={172} h={180} />
    <Words x={46} y={58} size={15} bold>
      Who can do what
    </Words>
    {[
      ["Ask", true],
      ["Approve", true],
      ["See other", false],
    ].map(([t, ok], i) => (
      <g key={String(t)}>
        <rect x={44} y={72 + i * 42} width={140} height={34} rx={9} fill={pale} />
        <Words x={56} y={94 + i * 42}>
          {i === 2 ? "Other company" : String(t)}
        </Words>
        {ok ? (
          <Tick x={168} y={89 + i * 42} />
        ) : (
          <Lock x={168} y={88 + i * 42} s={0.62} c="#8d929c" />
        )}
      </g>
    ))}
    <path d="M250 62l40 14v36c0 27-18 43-40 52-22-9-40-25-40-52V76z" fill={main} />
    <path d="M233 112l12 13 23-27" {...round} stroke="#fff" strokeWidth={7} />
  </>
);
const FindApprover = () => (
  <>
    <Page x={26} y={78} w={64} h={84} />
    <Arrow d="M102 120h46M148 120c24 0 14-64 44-64M148 120c24 0 14 64 44 64" />
    <path d="M148 120h44" {...round} stroke={mid} strokeWidth={3.5} />
    {["Finance", "Manager", "Director"].map((t, i) => (
      <g key={t} opacity={i === 1 ? 1 : 0.55}>
        <Card x={196} y={32 + i * 64} w={108} h={48} r={24} />
        <Face x={220} y={56 + i * 64} on={i === 1} r={16} />
        <Words x={242} y={61 + i * 64} bold={i === 1} size={13}>
          {t}
        </Words>
      </g>
    ))}
  </>
);
const Deadline = () => (
  <>
    <circle cx={104} cy={125} r={66} fill="var(--shade)" />
    <circle cx={104} cy={120} r={66} fill="#fff" />
    <circle cx={104} cy={120} r={54} fill="none" stroke={sky} strokeWidth={9} />
    <path d="M104 66a54 54 0 1 1-51 72" {...round} stroke={main} strokeWidth={9} />
    <path d="M104 88v33l20 12" {...round} stroke={ink} strokeWidth={6} />
    <Card x={196} y={134} w={96} h={48} r={24} />
    <Face x={220} y={158} r={16} />
    <Bar x={242} y={155} w={36} />
    <Arrow d="M244 124V98M235 107l9-9 9 9" />
    <Card x={196} y={42} w={96} h={48} r={24} />
    <Face x={220} y={66} on r={16} />
    <Bar x={242} y={63} w={36} c={ink} />
    <Words x={244} y={204} mid size={12} c="var(--ink)">
      Out of time?
    </Words>
  </>
);
const Decide = () => (
  <>
    <Card x={44} y={28} w={232} h={184} />
    <Face x={76} y={60} />
    <Bar x={104} y={50} w={98} h={8} c={ink} />
    <Bar x={104} y={65} w={66} />
    <rect x={60} y={90} width={200} height={58} rx={10} fill={pale} />
    {[170, 148, 96].map((w, i) => (
      <Bar key={w} x={72} y={101 + i * 14} w={w} />
    ))}
    <Button x={60} y={164} w={94} on={false}>
      Decline
    </Button>
    <Button x={164} y={164} w={96}>
      Approve
    </Button>
    <Pointer x={236} y={184} />
  </>
);
const AutoFinish = () => (
  <>
    <Card x={40} y={26} w={168} h={188} />
    <Words x={58} y={54} size={15} bold>
      Done for you
    </Words>
    {["Team told", "Record saved", "Request closed"].map((t, i) => (
      <g key={t}>
        <Tick x={68} y={84 + i * 42} />
        <Words x={86} y={89 + i * 42}>
          {t}
        </Words>
        {i < 2 && <path d={`M68 ${98 + i * 42}v14`} stroke={sky} strokeWidth={3} />}
      </g>
    ))}
    <Tick x={236} y={120} r={46} />
  </>
);

// EvitalRx
const qr = ["1110111", "1010101", "1110111", "0001010", "1110110", "1010011", "1110101"];
const Scan = () => (
  <>
    <Phone x={108} y={22}>
      {qr.flatMap((row, r) =>
        [...row].map((c, i) =>
          c === "1" ? (
            <rect
              key={`${r}${i}`}
              x={20 + i * 9.2}
              y={50 + r * 9.2}
              width={9.5}
              height={9.5}
              fill={ink}
            />
          ) : null,
        ),
      )}
      <Button x={16} y={142} w={72}>
        Scan
      </Button>
    </Phone>
    <path
      d="M78 78V62a12 12 0 0 1 12-12h6M242 78V62a12 12 0 0 0-12-12h-6M78 148v16a12 12 0 0 0 12 12h6M242 148v16a12 12 0 0 1-12 12h-6"
      {...round}
      stroke={mid}
      strokeWidth={5}
    />
  </>
);
const OneTime = () => (
  <>
    <Card x={118} y={26} w={176} h={50} r={25} />
    <Words x={140} y={56}>
      Your code: 4826
    </Words>
    <Card x={30} y={98} w={260} h={112} />
    <Words x={50} y={126} size={15} bold>
      Enter code
    </Words>
    {["4", "8", "2", "6"].map((n, i) => (
      <g key={n}>
        <rect
          x={50 + i * 57}
          y={140}
          width={48}
          height={50}
          rx={10}
          fill={i === 3 ? "#fff" : sky}
          stroke={i === 3 ? main : "none"}
          strokeWidth={2.5}
        />
        <Words x={74 + i * 57} y={174} size={25} bold mid>
          {n}
        </Words>
      </g>
    ))}
  </>
);
const Biometric = () => (
  <>
    <Card x={84} y={28} w={152} h={184} r={22} />
    <g transform="translate(160 106) scale(1.35)">
      <path
        d="M-30 12c-6-42 14-54 30-54s34 14 29 54M-20 22c-7-42 5-53 20-53s25 12 19 52M-10 29c-6-38-1-49 10-49s15 12 10 46M0-8v34"
        {...round}
        stroke={main}
        strokeWidth={4}
      />
    </g>
    <path d="M100 112h120" stroke={mid} strokeWidth={3} strokeLinecap="round" />
    <Words x={160} y={192} mid size={15} bold>
      Verified
    </Words>
    <Tick x={234} y={36} r={18} />
  </>
);
const HealthCard = () => (
  <>
    <Card x={38} y={46} w={244} h={148} r={18} />
    <path d="M38 84V64a18 18 0 0 1 18-18h208a18 18 0 0 1 18 18v20z" fill={main} />
    <Words x={58} y={71} size={16} bold c="#fff">
      Health ID (ABHA)
    </Words>
    <rect x={58} y={102} width={62} height={72} rx={10} fill={sky} />
    <Face x={89} y={138} r={25} on />
    <Bar x={138} y={106} w={112} h={10} c={ink} />
    <Bar x={138} y={126} w={84} />
    <Bar x={138} y={142} w={98} />
    <Bar x={138} y={158} w={58} />
  </>
);
const Scramble = () => (
  <>
    <Page x={26} y={66} w={84} h={108} />
    <Arrow d="M122 120h18M180 120h18M190 112l8 8-8 8" />
    <circle cx={160} cy={120} r={30} fill="#fff" />
    <Lock x={160} y={116} s={1.15} />
    <Card x={210} y={66} w={84} h={108} r={8} fill={ink} />
    {["x7#k9", "q@2%v", "8&zr!", "m$4w*", "t1^p0"].map((t, i) => (
      <text
        key={t}
        x={252}
        y={87 + i * 18}
        fontSize={14}
        textAnchor="middle"
        fill={mid}
        fontFamily="ui-monospace, monospace"
      >
        {t}
      </text>
    ))}
  </>
);
const Hospital = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <Card x={0} y={28} w={88} h={82} r={8} />
    <Card x={22} y={0} w={44} h={110} r={8} />
    <path d="M44 12v22M33 23h22" stroke={main} strokeWidth={7} />
    {[7, 71].flatMap((wx) =>
      [44, 66].map((wy) => (
        <rect key={`${wx}${wy}`} x={wx} y={wy} width={10} height={12} rx={2} fill={mid} />
      )),
    )}
    <rect x={35} y={82} width={18} height={28} rx={3} fill={ink} />
  </g>
);
const Share = () => (
  <>
    <Hospital x={24} y={62} />
    <Phone x={196} y={22}>
      <Words x={52} y={42} mid size={13} bold>
        My records
      </Words>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={14} y={54 + i * 40} width={76} height={32} rx={8} fill={pale} />
          <Bar x={22} y={64 + i * 40} w={i === 1 ? 34 : 42} c={ink} h={5} />
          <Bar x={22} y={74 + i * 40} w={28} h={4} />
          <Tick x={78} y={70 + i * 40} r={7} />
        </g>
      ))}
    </Phone>
    <Arrow d="M124 100h58M174 92l8 8-8 8M182 136h-58M132 128l-8 8 8 8" />
  </>
);

// MediAssist
const files = ["Lab report", "Discharge note", "Drug guideline"];
const Upload = () => (
  <>
    <Card x={44} y={22} w={232} h={196} />
    <rect
      x={60}
      y={38}
      width={200}
      height={54}
      rx={10}
      fill={sky}
      stroke={mid}
      strokeWidth={2}
      strokeDasharray="6 5"
    />
    <path d="M160 78V53M150 62l10-10 10 10" {...round} stroke={main} strokeWidth={3.5} />
    {files.map((t, i) => (
      <g key={t}>
        <rect x={60} y={102 + i * 35} width={200} height={29} rx={8} fill={pale} />
        <rect x={68} y={107 + i * 35} width={15} height={19} rx={3} fill={i === 1 ? mid : main} />
        <Words x={92} y={121 + i * 35} size={13}>
          {t}
        </Words>
        <Tick x={246} y={116.5 + i * 35} r={7} />
      </g>
    ))}
  </>
);
const Reading = () => (
  <>
    <Card x={40} y={34} w={240} h={172} />
    <Words x={60} y={62} size={15} bold>
      Reading files
    </Words>
    {files.map((t, i) => (
      <g key={t}>
        <Words x={60} y={90 + i * 38} size={13}>
          {t}
        </Words>
        <Bar x={60} y={98 + i * 38} w={200} h={8} c={pale} />
        <Bar x={60} y={98 + i * 38} w={[200, 138, 52][i]} h={8} c={main} />
      </g>
    ))}
  </>
);
const Organize = () => (
  <>
    <Page x={22} y={58} w={78} h={124} />
    <Arrow d="M112 120h24M128 112l8 8-8 8" />
    {["Dosage", "Test results", "Care plan"].map((t, i) => (
      <g key={t}>
        <Card x={150} y={24 + i * 67} w={148} h={56} r={12} />
        <rect x={150} y={24 + i * 67} width={8} height={56} rx={4} fill={[main, mid, ink][i]} />
        <Words x={170} y={46 + i * 67} size={13} bold>
          {t}
        </Words>
        <Bar x={170} y={55 + i * 67} w={108} h={5} />
        <Bar x={170} y={65 + i * 67} w={76} h={5} />
      </g>
    ))}
  </>
);
const AskQuestion = () => (
  <>
    <Face x={62} y={76} r={30} on />
    <Card x={106} y={42} w={186} h={70} r={20} />
    <Words x={124} y={72} size={15}>
      Is this dose safe with
    </Words>
    <Words x={124} y={93} size={15}>
      kidney problems?
    </Words>
    <Card x={30} y={146} w={260} h={50} r={25} />
    <circle cx={58} cy={170} r={8} fill="none" stroke={grey} strokeWidth={3.5} />
    <path d="M64 176l7 7" {...round} stroke={grey} strokeWidth={3.5} />
    <Bar x={84} y={167} w={120} c={ink} />
    <circle cx={265} cy={171} r={18} fill={main} />
    <path d="M265 179v-16M258 170l7-7 7 7" {...round} stroke="#fff" strokeWidth={3} />
  </>
);
const Rank = () => (
  <>
    {[
      { y: 24, w: 250, n: "Best match" },
      { y: 104, w: 226, n: "Good match" },
      { y: 170, w: 202, n: "Weak match" },
    ].map((r, i) => (
      <g key={r.n} opacity={[1, 0.8, 0.5][i]}>
        <Card x={160 - r.w / 2} y={r.y} w={r.w} h={i ? 54 : 70} r={12} />
        <circle
          cx={160 - r.w / 2 + 25}
          cy={r.y + (i ? 27 : 35)}
          r={13}
          fill={i ? "#e6e7eb" : main}
        />
        <Words x={160 - r.w / 2 + 25} y={r.y + (i ? 32 : 40)} mid bold c={i ? ink : "#fff"}>
          {String(i + 1)}
        </Words>
        <Words x={160 - r.w / 2 + 48} y={r.y + 23} size={13} bold>
          {r.n}
        </Words>
        {i === 0 && <rect x={79} y={r.y + 31} width={150} height={13} rx={4} fill={sky} />}
        <Bar x={160 - r.w / 2 + 48} y={r.y + 35} w={i ? 120 : 136} h={5} c={i ? grey : main} />
        {i === 0 && <Bar x={83} y={r.y + 51} w={170} h={5} />}
      </g>
    ))}
  </>
);
const Sourced = () => (
  <>
    <Card x={40} y={24} w={240} h={192} r={20} />
    <Words x={60} y={54} size={15} bold>
      Answer
    </Words>
    {[200, 178, 192, 120].map((w, i) => (
      <Bar key={w} x={60} y={68 + i * 15} w={w} c={ink} />
    ))}
    <path d="M60 136h200" stroke={pale} strokeWidth={2} />
    <Words x={60} y={156} size={12} c="#6e6e73">
      Sources
    </Words>
    {["Drug guideline", "Lab report"].map((t, i) => (
      <g key={t}>
        <rect x={60 + i * 112} y={166} width={i ? 88 : 106} height={30} rx={8} fill={sky} />
        <Words x={60 + i * 112 + (i ? 44 : 53)} y={186} size={13} mid c={main}>
          {t}
        </Words>
      </g>
    ))}
  </>
);

// AI Support Desk
const CustomerAsks = () => (
  <>
    <Face x={62} y={150} r={34} on />
    <path
      d="M118 44h158a18 18 0 0 1 18 18v58a18 18 0 0 1-18 18H136l-26 20 4-28a18 18 0 0 1-14-18V62a18 18 0 0 1 18-18z"
      fill="#1d1d1f"
      opacity={0.1}
      transform="translate(0 5)"
    />
    <path
      d="M118 44h158a18 18 0 0 1 18 18v58a18 18 0 0 1-18 18H136l-26 20 4-28a18 18 0 0 1-14-18V62a18 18 0 0 1 18-18z"
      fill="#fff"
    />
    <Words x={120} y={84} size={16}>
      Hi, my order has
    </Words>
    <Words x={120} y={108} size={16}>
      not arrived yet.
    </Words>
  </>
);
const Sort = () => (
  <>
    <Card x={24} y={70} w={108} h={100} r={14} />
    <Words x={40} y={96} size={14} bold>
      Ticket
    </Words>
    {[76, 64, 48].map((w, i) => (
      <Bar key={w} x={40} y={110 + i * 14} w={w} />
    ))}
    <Arrow d="M144 120h28M164 112l8 8-8 8" />
    {["Payment", "Delivery", "Returns"].map((t, i) => (
      <g key={t}>
        <Card x={184} y={40 + i * 56} w={112} h={44} r={22} fill={i === 1 ? main : "#fff"} />
        <Words
          x={i === 1 ? 202 : 240}
          y={67 + i * 56}
          mid={i !== 1}
          bold={i === 1}
          c={i === 1 ? "#fff" : "#6e6e73"}
        >
          {t}
        </Words>
        {i === 1 && <path d="M270 118l5 6 9-11" {...round} stroke="#fff" strokeWidth={3} />}
      </g>
    ))}
  </>
);
const PastAnswers = () => (
  <>
    {["Late parcel, solved", "Tracking help article", "Delivery delay, solved"].map((t, i) => (
      <g key={t}>
        <Card x={36} y={30 + i * 62} w={216} h={50} r={12} />
        <Tick x={60} y={55 + i * 62} r={11} c={i === 1 ? mid : main} />
        <Words x={82} y={60 + i * 62} size={14}>
          {t}
        </Words>
      </g>
    ))}
    <path d="M262 176l26 28" {...round} stroke={mid} strokeWidth={11} />
    <circle cx={242} cy={152} r={30} fill="#fff" opacity={0.4} />
    <circle cx={242} cy={152} r={30} fill="none" stroke={mid} strokeWidth={7} />
  </>
);
const OrderStatus = () => (
  <>
    <Card x={30} y={44} w={260} h={152} />
    <Words x={50} y={74} size={15} bold>
      Order status
    </Words>
    <path d="M70 116h180" stroke={sky} strokeWidth={6} strokeLinecap="round" />
    <path d="M70 116h90" stroke={main} strokeWidth={6} strokeLinecap="round" />
    <Tick x={70} y={116} r={13} />
    <Tick x={160} y={116} r={13} />
    <circle cx={250} cy={116} r={11} fill="#fff" stroke={mid} strokeWidth={4} />
    {["Packed", "On the way", "Delivered"].map((t, i) => (
      <Words
        key={t}
        x={70 + i * 90}
        y={150}
        mid
        size={12.5}
        bold={i === 1}
        c={i === 1 ? ink : "#6e6e73"}
      >
        {t}
      </Words>
    ))}
    <Bar x={50} y={170} w={130} />
  </>
);
const DraftCheck = () => (
  <>
    <Card x={30} y={28} w={206} h={184} />
    <Words x={50} y={58} size={15} bold>
      Draft reply
    </Words>
    {[166, 150, 160, 92].map((w, i) => (
      <Bar key={w} x={50} y={74 + i * 15} w={w} />
    ))}
    <Button x={50} y={158} w={72} on={false}>
      Edit
    </Button>
    <Button x={130} y={158} w={88}>
      Approve
    </Button>
    <Face x={256} y={84} r={36} on />
    <Pointer x={196} y={178} />
  </>
);
const Replied = () => (
  <>
    <Card x={84} y={24} w={206} h={44} r={22} fill={main} />
    <Words x={104} y={51} c="#fff">
      My order has not arrived.
    </Words>
    <Card x={30} y={84} w={232} h={122} r={20} />
    <Words x={50} y={112}>
      It is on the way. Here is
    </Words>
    <Words x={50} y={132}>
      how to track it.
    </Words>
    <rect x={50} y={150} width={148} height={36} rx={10} fill={sky} />
    <Words x={64} y={173} size={13} c={main}>
      Tracking help article
    </Words>
    <Tick x={262} y={200} r={17} />
  </>
);

// Activity Recognition
const wave = (y: number, a: number, x = 0) =>
  `M${x} ${y}c8 0 8-${a} 16-${a}s8 ${a * 2} 16 ${a * 2} 8-${a * 2.4} 16-${a * 2.4} 8 ${a * 2} 16 ${a * 2} 8-${a * 1.4} 16-${a * 1.4} 8 ${a * 0.8} 16 ${a * 0.8}`;
const Sense = () => (
  <>
    <g transform="rotate(10 160 120)">
      <Phone x={108} y={22}>
        {[70, 108, 146].map((y, i) => (
          <path
            key={y}
            d={wave(y, 8 + i * 2, 4)}
            {...round}
            stroke={[main, mid, ink][i]}
            strokeWidth={3.5}
          />
        ))}
      </Phone>
    </g>
    <path
      d="M78 76c-14 28-16 56-6 88M54 64c-18 36-20 74-6 112M244 76c14 28 14 56 4 88M268 64c16 36 18 74 4 112"
      {...round}
      stroke={mid}
      strokeWidth={5}
    />
  </>
);
const Waves = () => (
  <>
    <Card x={28} y={26} w={264} h={188} />
    {["Up", "Side", "Turn"].map((t, i) => (
      <g key={t}>
        <Words x={46} y={68 + i * 56} size={13} c="#6e6e73">
          {t}
        </Words>
        <path
          d={
            wave(63 + i * 56, 10 + i * 2, 88) +
            wave(63 + i * 56, 10 + i * 2, 88).replace(/^M\S+ \S+?c/, "c")
          }
          {...round}
          stroke={[main, mid, ink][i]}
          strokeWidth={4}
        />
        {i < 2 && <path d={`M46 ${92 + i * 56}h228`} stroke={pale} strokeWidth={2} />}
      </g>
    ))}
  </>
);
const Windowed = () => (
  <>
    <Card x={22} y={52} w={276} h={136} />
    <path
      d={wave(120, 20, 64) + wave(120, 20, 64).replace(/^M\S+ \S+?c/, "c")}
      {...round}
      stroke={main}
      strokeWidth={4.5}
    />
    <rect
      x={178}
      y={38}
      width={76}
      height={164}
      rx={12}
      fill="none"
      stroke={mid}
      strokeWidth={3}
      strokeDasharray="6 6"
    />
    <rect x={88} y={38} width={76} height={164} rx={12} fill={main} opacity={0.14} />
    <rect x={88} y={38} width={76} height={164} rx={12} fill="none" stroke={main} strokeWidth={4} />
    <Arrow d="M146 218h52M190 210l8 8-8 8" />
  </>
);
const Measure = () => (
  <>
    <Card x={24} y={60} w={90} h={120} />
    <path
      d={wave(120, 17, 20)}
      transform="translate(17 24) scale(.8)"
      {...round}
      stroke={main}
      strokeWidth={4}
    />
    <Arrow d="M124 120h22M138 112l8 8-8 8" />
    <Card x={158} y={34} w={138} h={172} />
    {["Strength", "Speed", "Steadiness"].map((t, i) => (
      <g key={t}>
        <Words x={174} y={64 + i * 50} size={13}>
          {t}
        </Words>
        <Bar x={174} y={74 + i * 50} w={106} h={9} c={pale} />
        <Bar x={174} y={74 + i * 50} w={[88, 62, 38][i]} h={9} c={main} />
      </g>
    ))}
  </>
);
const Votes = () => (
  <>
    {["Walk", "Walk", "Sit"].map((t, i) => (
      <g key={i} transform={`translate(${22 + i * 96} 24)`}>
        <Card x={0} y={0} w={84} h={116} />
        <path
          d="M42 22L24 48M42 22l18 26M24 48l-8 24M24 48l8 24M60 48l-8 24M60 48l8 24"
          {...round}
          stroke={grey}
          strokeWidth={3}
        />
        <path
          d={i === 2 ? "M42 22l18 26 8 24" : "M42 22L24 48l8 24"}
          {...round}
          stroke={main}
          strokeWidth={4}
        />
        <circle cx={42} cy={22} r={7} fill={ink} />
        <Words x={42} y={100} mid bold>
          {t}
        </Words>
      </g>
    ))}
    <Card x={66} y={160} w={188} h={52} r={26} />
    <Tick x={94} y={186} r={14} />
    <Words x={118} y={192} size={16} bold>
      Walk wins, 2 to 1
    </Words>
  </>
);
const Named = () => (
  <>
    <Card x={34} y={26} w={252} h={188} r={20} />
    <circle cx={108} cy={116} r={58} fill={sky} />
    <circle cx={114} cy={78} r={11} fill={main} />
    <path d="M112 98l-6 32" {...round} stroke={main} strokeWidth={14} />
    <path
      d="M113 98l14 14 12-2M110 98l-16 8-4 16M106 132l14 14 4 20M105 132l-10 16-14 14"
      {...round}
      stroke={main}
      strokeWidth={7}
    />
    <Words x={184} y={92} size={13} c="#6e6e73">
      You are
    </Words>
    <Words x={184} y={118} size={22} bold>
      Walking
    </Words>
    <Tick x={196} y={148} r={12} />
  </>
);

type Picture = () => React.ReactNode;

export const pictures: Record<LineId, [Picture, Picture, Picture, Picture, Picture, Picture]> = {
  F: [RequestForm, Access, FindApprover, Deadline, Decide, AutoFinish],
  E: [Scan, OneTime, Biometric, HealthCard, Scramble, Share],
  M: [Upload, Reading, Organize, AskQuestion, Rank, Sourced],
  S: [CustomerAsks, Sort, PastAnswers, OrderStatus, DraftCheck, Replied],
  H: [Sense, Waves, Windowed, Measure, Votes, Named],
};

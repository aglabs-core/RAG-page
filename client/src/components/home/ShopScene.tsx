const NIGHT = {
  skyTop: "#0B2E29", skyBottom: "#14493F", far: "#0F3A33", near: "#123F37",
  wall: "#1E5D4F", wallShade: "#174A3F", trim: "#2B7463", ground: "#0A2420", curb: "#123830",
  glass: "#0C2A26", shelf: "#1B4A40", jar: "#276354", door: "#123A32", frame: "#2B7463",
  awningLight: "#E9DFC9", awningGreen: "#2FA866", sign: "#0E332D", signText: "#F6EBD8",
};
const DAY: typeof NIGHT = {
  skyTop: "#CDEFDD", skyBottom: "#FBE9C4", far: "#B2DFCB", near: "#A3D5BF",
  wall: "#2F8C73", wallShade: "#25755F", trim: "#1F6552", ground: "#D9CDB6", curb: "#BFB198",
  glass: "#FFE7AE", shelf: "#C98F4B", jar: "#A65F3A", door: "#1B5C4A", frame: "#1B5C4A",
  awningLight: "#FFFDF6", awningGreen: "#1FB45B", sign: "#123F35", signText: "#FFF6E4",
};

// [x, y do topo, largura, cor]
const SKYLINE = [
  [0, 556, 120, "far"], [110, 540, 90, "near"], [200, 562, 150, "far"], [340, 546, 80, "near"],
  [420, 532, 130, "far"], [540, 440, 110, "near"], [1190, 420, 60, "far"],
] as const;
const LIT_WINDOWS = [[565, 470], [600, 500], [1206, 450]];
const STARS = [[640, 60], [720, 28], [860, 34], [1010, 30], [560, 110], [1080, 40], [430, 60], [300, 40]];
// [x, y do topo, largura, altura]
const JARS = [
  [895, 420, 18, 26], [918, 428, 24, 18], [948, 416, 16, 30], [1064, 418, 20, 28], [1090, 426, 26, 20],
  [1121, 416, 16, 30], [898, 466, 26, 30], [932, 474, 18, 22], [1078, 462, 18, 34], [1102, 474, 30, 22],
];

/**
 * A loja da história da página: fechada à noite, com o celular aceso na
 * vitrine, e aberta de manhã. Decorativa, por isso fica fora da leitura de tela.
 */
export function ShopScene({ time }: { time: "night" | "day" }) {
  const night = time === "night";
  const c = night ? NIGHT : DAY;
  const id = (name: string) => `lp-${name}-${time}`;

  return (
    <svg aria-hidden="true" className="lp-scene" viewBox="0 0 1248 660" preserveAspectRatio="xMaxYMax slice">
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset=".35" stopColor={c.skyTop} />
          <stop offset="1" stopColor={c.skyBottom} />
        </linearGradient>
        <radialGradient id={id("glow")}>
          <stop offset="0" stopColor="#7CF7AE" stopOpacity=".62" />
          <stop offset="1" stopColor="#7CF7AE" stopOpacity="0" />
        </radialGradient>
        <clipPath id={id("window")}>
          <rect x="880" y="396" width="270" height="136" />
        </clipPath>
      </defs>

      {/* Céu e cidade ao fundo */}
      <rect width="1248" height="660" fill={`url(#${id("sky")})`} />
      {night ? (
        <g className="lp-night-sky">
          <circle cx="1160" cy="74" r="30" fill="#F6EBD8" />
          <circle cx="1148" cy="67" r="26" fill={c.skyTop} />
          {STARS.map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.7" fill="#F6EBD8" opacity=".7" />)}
        </g>
      ) : (
        <circle className="lp-scene-edge" cx="604" cy="432" r="64" fill="#FFD36B" />
      )}
      {SKYLINE.map(([x, y, width, tone]) => (
        <rect key={x} x={x} y={y} width={width} height={600 - y} fill={c[tone]} />
      ))}
      {night && LIT_WINDOWS.map(([x, y]) => (
        <rect key={x} x={x} y={y} width="9" height="12" fill="#E9C779" opacity=".55" />
      ))}
      <rect y="600" width="1248" height="60" fill={c.ground} />
      <rect y="600" width="1248" height="8" fill={c.curb} />

      {/* Fachada e letreiro */}
      <rect x="690" y="284" width="490" height="318" fill={c.wall} />
      <path d="M690 382h490v60L690 402z" fill={c.wallShade} />
      <rect x="678" y="270" width="514" height="18" rx="3" fill={c.trim} />
      <rect x="690" y="586" width="490" height="16" fill={c.wallShade} />
      <rect x="800" y="294" width="270" height="38" rx="4" fill={c.sign} />
      <text x="935" y="321" textAnchor="middle" fontWeight="600" fontSize="23" fill={c.signText}>Doceria Aurora</text>

      {/* Porta com a placa */}
      <rect x="724" y="396" width="122" height="206" fill={c.frame} />
      <rect x="733" y="405" width="104" height="197" fill={c.door} />
      <rect x="744" y="416" width="82" height="112" fill={c.glass} />
      <rect x="826" y="540" width="5" height="24" rx="2" fill={c.awningLight} />
      <path d="M785 424l-24 26M785 424l24 26" stroke={c.awningLight} strokeWidth="1.5" />
      <rect x="746" y="448" width="78" height="30" rx="4" fill="#FFF9EC" />
      <text x="785" y="468.5" textAnchor="middle" fontWeight="700" fontSize="14" fill="#7A2B1B">
        {night ? "FECHADO" : "ABERTO"}
      </text>

      {/* Vitrine com o celular */}
      <rect x="870" y="386" width="290" height="156" fill={c.frame} />
      <rect x="880" y="396" width="270" height="136" fill={c.glass} />
      <g clipPath={`url(#${id("window")})`}>
        <rect x="880" y="446" width="270" height="5" fill={c.shelf} />
        <rect x="880" y="496" width="270" height="36" fill={c.shelf} />
        {JARS.map(([x, y, width, height]) => (
          <rect key={x} x={x} y={y} width={width} height={height} rx="4" fill={c.jar} />
        ))}
        {night && <circle cx="1008" cy="478" r="110" fill={`url(#${id("glow")})`} />}
        <rect x="988" y="440" width="40" height="70" rx="7" fill="#041613" />
        <rect x="992" y="445" width="32" height="60" rx="3" fill="#D9FDD3" />
        <rect x="995" y="452" width="19" height="9" rx="3" fill="#fff" />
        <rect x="1001" y="466" width="20" height="13" rx="3" fill="#1FCB63" />
        <rect x="995" y="484" width="17" height="8" rx="3" fill="#fff" />
      </g>
      <rect x="862" y="540" width="306" height="10" fill={c.trim} />

      {/* Toldo e vaso */}
      {Array.from({ length: 10 }, (_, i) => (
        <path key={i} d={`M${690 + i * 49} 338h49v44a24.5 17 0 0 1-49 0z`} fill={i % 2 ? c.awningLight : c.awningGreen} />
      ))}
      <path d="M690 338h490v14H690z" fill="#04211B" opacity=".16" />
      <path d="M1180 602c-6-30 0-52 14-62 12 12 18 34 10 62z" fill={c.awningGreen} />
      <path d="M1172 580h50l-6 28h-38z" fill="#9A5B3C" />

      {/* Poste */}
      <g className="lp-scene-edge">
        <path d="M649 302h6v300h-6zM632 280h40l-7-14h-26z" fill="#061B17" />
        {night && (
          <>
            <path d="M640 292L556 600H748L664 292z" fill="#F4D58A" opacity=".13" />
            <ellipse cx="652" cy="602" rx="100" ry="9" fill="#F4D58A" opacity=".25" />
          </>
        )}
        <circle cx="652" cy="290" r="11" fill={night ? "#FFE9AE" : "#FBF3DE"} />
      </g>

      {/* O gato vigia à noite e dorme de dia */}
      {night ? (
        <>
          <path d="M872 598c-3-22 2-34 12-40l-2-14 8 6h8l8-6-1 15c10 8 12 24 10 39 10 0 17-6 16-18-1-5 6-6 7 0 2 17-9 25-26 25h-32c-6 0-8-3-8-7z" fill="#06201B" />
          <circle cx="891" cy="556" r="1.8" fill="#1FCB63" />
          <circle cx="899" cy="556" r="1.8" fill="#1FCB63" />
        </>
      ) : (
        <path d="M862 604c-2-13 8-20 26-20 20 0 33 5 36 14 4-3 12-3 18 0 3 2 1 6-3 5-8-1-10 5-20 5h-50c-5 0-7-1-7-4zM866 590l-8-12 1 14zM848 590c0-9 7-14 15-14s14 6 14 13-6 13-15 13-14-5-14-12zM850 580l0-10 9 6zM868 576l9-6 0 11z" fill="#3B2C22" />
      )}
    </svg>
  );
}

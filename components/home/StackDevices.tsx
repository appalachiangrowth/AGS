/**
 * Realistic device frames (MacBook-style laptop + iPhone-style phone) and the
 * AGS Automotive dealer-platform UI shown on them. Pure HTML/CSS/SVG,
 * so text stays crisp at every size. All numbers are illustrative demo data.
 */
import { useId, useState, type ReactNode } from "react";
import { BarChart3, Bell, Car, Globe, LayoutDashboard, LayoutGrid, Megaphone, Search, Settings, Users } from "lucide-react";
import { LogoMark } from "@/components/ui/Logo";

/* ─────────────────────────── Device frames ─────────────────────────── */

export const LAPTOP = { w: 640, screenW: 616, screenH: 385 };

/* ── Realistic MacBook-Pro-style laptop ──────────────────────────────────────
   Lid: thin aluminium rim, black glass bezel, notch with camera, hinge.
   Base: an aluminium deck drawn in real 3D (tilted towards the viewer) with a full
   keyboard (legends, function row, Touch ID, inverted-T arrows), speaker grilles,
   a large glass trackpad and the front edge with its thumb notch. */

const KEY = "relative flex items-center justify-center rounded-[3px] bg-[linear-gradient(180deg,#2a2c31,#17181c)] text-[6.5px] font-medium leading-none text-white/60 shadow-[inset_0_1px_0_rgba(255,255,255,.12),0_1px_1.5px_rgba(0,0,0,.7)]";

function K({ u = 1, children, className = "" }: { u?: number; children?: ReactNode; className?: string }) {
  return (
    <span className={`${KEY} ${className}`} style={{ flex: `${u} ${u} 0` }}>
      {children}
    </span>
  );
}

function MacKeyboard() {
  const fn = ["F1", "F2", "F3", "F4", "F5", "F6", "F7", "F8", "F9", "F10", "F11", "F12"];
  const num = ["`", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "="];
  const q = ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "[", "]", "\\"];
  const a = ["A", "S", "D", "F", "G", "H", "J", "K", "L", ";", "'"];
  const z = ["Z", "X", "C", "V", "B", "N", "M", ",", ".", "/"];
  const row = "flex gap-[3px]";
  return (
    <div className="flex h-full flex-col gap-[3px] rounded-[6px] bg-[#0b0c0f] p-[4px] shadow-[inset_0_1px_3px_rgba(0,0,0,.9),0_1px_0_rgba(255,255,255,.7)]">
      <div className={`${row} h-[9%]`}>
        <K u={1.5}>esc</K>
        {fn.map((f) => (
          <K key={f}>{f}</K>
        ))}
        {/* Touch ID */}
        <K className="!bg-[radial-gradient(circle_at_50%_40%,#2b2e35,#111216)]">
          <span className="h-[70%] w-[70%] rounded-full border border-white/10" />
        </K>
      </div>
      <div className={`${row} flex-1`}>
        {num.map((k) => (
          <K key={k}>{k}</K>
        ))}
        <K u={1.5}>delete</K>
      </div>
      <div className={`${row} flex-1`}>
        <K u={1.5}>tab</K>
        {q.map((k) => (
          <K key={k}>{k}</K>
        ))}
      </div>
      <div className={`${row} flex-1`}>
        <K u={1.8}>caps</K>
        {a.map((k) => (
          <K key={k}>{k}</K>
        ))}
        <K u={1.7}>return</K>
      </div>
      <div className={`${row} flex-1`}>
        <K u={2.3}>shift</K>
        {z.map((k) => (
          <K key={k}>{k}</K>
        ))}
        <K u={2.2}>shift</K>
      </div>
      <div className={`${row} flex-1`}>
        <K>fn</K>
        <K>ctrl</K>
        <K>opt</K>
        <K u={1.3}>cmd</K>
        <K u={5.2} />
        <K u={1.3}>cmd</K>
        <K>opt</K>
        {/* inverted-T arrows */}
        <span className="flex flex-col gap-[2px]" style={{ flex: "3 3 0" }}>
          <span className="flex flex-1 gap-[2px]">
            <span className="flex-1" />
            <K>▲</K>
            <span className="flex-1" />
          </span>
          <span className="flex flex-1 gap-[2px]">
            <K>◀</K>
            <K>▼</K>
            <K>▶</K>
          </span>
        </span>
      </div>
    </div>
  );
}

const GRILLE_DOTS = "radial-gradient(circle,#7d828c 0.9px,transparent 1.1px) 0 0 / 4px 4px";

/**
 * The whole laptop lives in ONE 3D scene, so lid and base share the same perspective:
 * the base lies flat on the table (with real thickness: front edge, sides, underside),
 * the lid stands on the hinge leaning back ~12°, and the scene is turned and viewed
 * slightly from above. Shadows fall on the table under the base.
 */
const LID_H = LAPTOP.screenH + 27; // screen + bezels
const BASE_D = 390; // depth of the base (hinge → front edge)
const BASE_T = 11; // base thickness
const LID_T = 5; // lid thickness

export function Laptop({ children }: { children: ReactNode }) {
  const W = LAPTOP.w;
  const P3 = { transformStyle: "preserve-3d" as const };
  return (
    <div className="relative" style={{ width: W, height: LID_H + 120, perspective: 2600, perspectiveOrigin: "50% 15%" }}>
      <div className="absolute left-0 top-0" style={{ ...P3, width: W, height: LID_H, transformOrigin: "50% 100%", transform: "rotateX(-13deg) rotateY(-23deg)" }}>
        {/* ── base, lying on the table ── */}
        <div
          className="absolute left-0"
          style={{ ...P3, top: LID_H, width: W, height: BASE_D, transformOrigin: "50% 0", transform: "rotateX(90deg)" }}
        >
          {/* table shadow */}
          <div className="absolute -inset-6 rounded-[40px] bg-[rgba(16,24,72,.38)] blur-[22px]" style={{ transform: `translateZ(${-BASE_T - 1}px) translateY(10px)` }} />
          {/* underside */}
          <div className="absolute inset-0 rounded-[18px] bg-[#8a9099]" style={{ transform: `translateZ(${-BASE_T}px)` }} />
          {/* front edge */}
          <div
            className="absolute left-[18px] right-[18px] top-full rounded-b-[6px] bg-[linear-gradient(180deg,#d2d5db,#9ba0a9)]"
            style={{ height: BASE_T, transformOrigin: "50% 0", transform: "rotateX(-90deg)" }}
          >
            <span className="absolute left-1/2 top-0 h-[4px] w-[110px] -translate-x-1/2 rounded-b-[6px] bg-[#8c919a]" />
          </div>
          {/* left & right sides */}
          <div className="absolute left-0 top-[18px] bottom-[18px] bg-[linear-gradient(90deg,#b8bcc4,#9fa4ad)]" style={{ width: BASE_T, transformOrigin: "0 50%", transform: "rotateY(90deg)" }}>
            <span className="absolute left-[3px] top-[20%] h-[18px] w-[4px] rounded-[2px] bg-[#2a2d33]" />
            <span className="absolute left-[3px] top-[30%] h-[18px] w-[4px] rounded-[2px] bg-[#2a2d33]" />
          </div>
          <div className="absolute right-0 top-[18px] bottom-[18px] bg-[linear-gradient(90deg,#9fa4ad,#c3c7ce)]" style={{ width: BASE_T, transformOrigin: "100% 50%", transform: "rotateY(-90deg)" }} />
          {/* deck surface */}
          <div className="absolute inset-0 overflow-hidden rounded-[18px] bg-[linear-gradient(180deg,#d9dce1_0%,#e8eaee_35%,#dfe2e6_75%,#d0d3d9_100%)] shadow-[inset_0_0_0_1.5px_rgba(255,255,255,.85),inset_0_-2px_3px_rgba(0,0,0,.12)]">
            <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_30%,rgba(255,255,255,.55)_48%,transparent_64%)]" />
            <div className="absolute inset-x-0 top-0 h-[12%] bg-[linear-gradient(180deg,rgba(10,12,18,.25),transparent)]" />
            <div className="absolute left-[2.5%] top-[5%] h-[46%] w-[8%] rounded-[5px]" style={{ background: GRILLE_DOTS }} />
            <div className="absolute right-[2.5%] top-[5%] h-[46%] w-[8%] rounded-[5px]" style={{ background: GRILLE_DOTS }} />
            <div className="absolute left-[12%] right-[12%] top-[4%] h-[47%]">
              <MacKeyboard />
            </div>
            <div className="absolute left-1/2 top-[56%] h-[38%] w-[46%] -translate-x-1/2 rounded-[14px] bg-[linear-gradient(170deg,#eceef1,#d6d9de)] shadow-[inset_0_0_0_1px_rgba(90,96,108,.25),inset_0_1.5px_0_rgba(255,255,255,.9)]" />
          </div>
        </div>

        {/* ── lid, standing on the hinge and leaning back ── */}
        <div className="absolute left-0 top-0" style={{ ...P3, width: W, height: LID_H, transformOrigin: "50% 100%", transform: "rotateX(16deg)" }}>
          {/* lid body thickness (aluminium) */}
          {Array.from({ length: LID_T }).map((_, k) => (
            <div key={k} className="absolute inset-0 rounded-[20px]" style={{ transform: `translateZ(${-(k + 1)}px)`, background: k === LID_T - 1 ? "#a7acb5" : "#c4c8cf" }} />
          ))}
          {/* hinge */}
          <div className="absolute bottom-[-4px] left-[7%] right-[7%] h-[8px] rounded-b-[5px] bg-[linear-gradient(180deg,#2a2c31,#55585f)]" style={{ transform: "translateZ(-3px)" }} />
          {/* front: rim → bezel → screen */}
          <div className="absolute inset-0 rounded-[20px] bg-[linear-gradient(160deg,#eceef1,#b9bec7_55%,#9aa0aa)] p-[2px]">
            <div className="relative h-full w-full rounded-[18px] bg-[#07080a] px-[11px] pb-[13px] pt-[12px]">
              <span className="absolute left-1/2 top-[4px] h-[5px] w-[5px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_35%,#4a5a7a,#0d1220_70%)] ring-1 ring-[#1c2230]" />
              <div className="relative h-full w-full overflow-hidden rounded-[6px] bg-white">
                {children}
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,.18)_0%,transparent_32%)]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Phone({ children }: { children: ReactNode }) {
  return (
    <div className="relative h-[356px] w-[176px] rounded-[40px] bg-gradient-to-br from-[#4a4f5c] via-[#1c1f26] to-[#3a3f4a] p-[3px] shadow-[0_40px_70px_-25px_rgba(16,24,72,.6)]">
      <div className="h-full w-full rounded-[37px] bg-[#0b0d12] p-[6px]">
        <div className="relative h-full w-full overflow-hidden rounded-[31px] bg-white">
          <span className="absolute left-1/2 top-[7px] z-20 h-[16px] w-[54px] -translate-x-1/2 rounded-full bg-black" />
          <div className="flex items-center justify-between px-5 pt-[8px] text-[9px] font-semibold text-[#0b1033]">
            <span>9:41</span>
            <span className="flex items-center gap-[3px]">
              <span className="flex items-end gap-[1.5px]">
                {[3, 5, 7, 9].map((h) => (
                  <span key={h} className="w-[2px] rounded-sm bg-current" style={{ height: h }} />
                ))}
              </span>
              <span className="ml-1 h-[8px] w-[15px] rounded-[3px] border border-current p-[1px]">
                <span className="block h-full w-[75%] rounded-[1px] bg-current" />
              </span>
            </span>
          </div>
          {children}
          <span className="absolute bottom-[6px] left-1/2 h-[4px] w-[58px] -translate-x-1/2 rounded-full bg-black/80" />
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────── Shared bits ─────────────────────────── */

function Shell({ brand, search, nav, active, accent, children }: { brand: ReactNode; search: string; nav: { label: string; Icon: typeof Car }[]; active: number; accent: string; children: ReactNode }) {
  return (
    <div className="flex h-full flex-col bg-[#f4f6fb] text-[#0b1033]">
      <div className="flex h-[38px] shrink-0 items-center justify-between border-b border-[#e6ebf3] bg-white px-3">
        {brand}
        <div className="flex h-[22px] w-[200px] items-center gap-1.5 rounded-md bg-[#f1f4f9] px-2 text-[9px] text-[#8a94a8]">
          <Search className="h-3 w-3" />
          {search}
        </div>
        <div className="flex items-center gap-2.5 text-[#5b6478]">
          <span className="relative">
            <Bell className="h-3.5 w-3.5" />
            <span className="absolute -right-[2px] -top-[2px] h-[6px] w-[6px] rounded-full border border-white" style={{ background: accent }} />
          </span>
          <LayoutGrid className="h-3.5 w-3.5" />
          <span className="grid h-[22px] w-[22px] place-items-center rounded-full text-[8px] font-bold text-white" style={{ background: accent }}>
            AG
          </span>
        </div>
      </div>
      <div className="flex min-h-0 flex-1">
        <div className="w-[116px] shrink-0 space-y-[2px] border-r border-[#e6ebf3] bg-white px-2 py-2.5">
          {nav.map(({ label, Icon }, i) => (
            <div
              key={label}
              className={`flex items-center gap-1.5 rounded-md px-2 py-[6px] text-[9px] font-medium ${i === active ? "" : "text-[#5b6478]"}`}
              style={i === active ? { background: `${accent}14`, color: accent } : undefined}
            >
              <Icon className="h-3 w-3 shrink-0" strokeWidth={2} />
              <span className="truncate">{label}</span>
            </div>
          ))}
        </div>
        <div className="min-w-0 flex-1 space-y-2 p-2.5">{children}</div>
      </div>
    </div>
  );
}

function Kpi({ label, value, delta, Icon, accent }: { label: string; value: string; delta: string; Icon: typeof Car; accent: string }) {
  return (
    <div className="rounded-lg bg-white p-2 shadow-[0_1px_2px_rgba(16,24,72,.06)]">
      <div className="flex items-start justify-between">
        <span className="text-[8.5px] font-medium text-[#5b6478]">{label}</span>
        <span className="grid h-[18px] w-[18px] place-items-center rounded-md" style={{ background: `${accent}14`, color: accent }}>
          <Icon className="h-2.5 w-2.5" strokeWidth={2.2} />
        </span>
      </div>
      <div className="mt-0.5 flex items-end justify-between">
        <span className="text-[17px] font-bold leading-none tracking-[-0.02em]">{value}</span>
        <span className="rounded-full bg-[#e7f8ef] px-1.5 py-[1px] text-[7.5px] font-semibold text-[#14915b]">↑ {delta}</span>
      </div>
    </div>
  );
}

function Panel({ title, right, children }: { title: string; right?: ReactNode; children: ReactNode }) {
  return (
    <div className="rounded-lg bg-white p-2 shadow-[0_1px_2px_rgba(16,24,72,.06)]">
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-[9.5px] font-bold">{title}</span>
        {right}
      </div>
      {children}
    </div>
  );
}

/** Bars + line chart. */
function BarLine({ bars, line, labels, accent, h = 78 }: { bars: number[]; line: number[]; labels: string[]; accent: string; h?: number }) {
  const W = 340;
  const n = bars.length;
  const step = W / n;
  const pts = line.map((v, i) => `${(i + 0.5) * step},${h - 12 - v * (h - 22)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${h}`} className="w-full" style={{ height: h }}>
      {[0.25, 0.5, 0.75].map((g) => (
        <line key={g} x1="0" x2={W} y1={(h - 12) * g} y2={(h - 12) * g} stroke="#eef1f6" />
      ))}
      {bars.map((v, i) => (
        <rect key={i} x={i * step + step * 0.28} y={h - 12 - v * (h - 22)} width={step * 0.44} height={v * (h - 22)} rx="2" fill={accent} opacity={0.22 + (i / n) * 0.6} />
      ))}
      <polyline points={pts} fill="none" stroke={accent} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      {line.map((v, i) => (
        <circle key={i} cx={(i + 0.5) * step} cy={h - 12 - v * (h - 22)} r="2.4" fill="#fff" stroke={accent} strokeWidth="1.6" />
      ))}
      {labels.map((l, i) => (
        <text key={l} x={(i + 0.5) * step} y={h - 2} textAnchor="middle" fontSize="7" fill="#8a94a8">
          {l}
        </text>
      ))}
    </svg>
  );
}

/** Side-profile vehicle illustration with paint gradient, glass and alloy wheels. */
export function CarArt({ type = "suv", paint = ["#f4f6fa", "#b7c0d0"], className = "" }: { type?: "suv" | "sedan"; paint?: [string, string] | string[]; className?: string }) {
  const id = `car${useId().replace(/[^a-zA-Z0-9]/g, "")}`; // unique per instance (desktop + mobile copies)
  const body =
    type === "suv"
      ? "M8 34 L10 24 Q12 20 18 19 L34 17 L44 9 Q47 7 52 7 L84 7 Q90 7 94 11 L102 18 L110 20 Q116 21 116 27 L116 34 Q116 37 113 37 L11 37 Q8 37 8 34 Z"
      : "M6 33 L8 27 Q10 24 16 23 L36 21 L48 13 Q51 11 56 11 L80 11 Q86 11 91 15 L100 21 L110 23 Q115 24 115 29 L115 33 Q115 36 112 36 L9 36 Q6 36 6 33 Z";
  const glass =
    type === "suv"
      ? ["M38 17 L47 10 Q49 9 52 9 L68 9 L68 17 Z", "M71 9 L84 9 Q88 9 91 12 L97 17 L71 17 Z"]
      : ["M42 21 L50 14 Q52 13 56 13 L70 13 L70 21 Z", "M73 13 L80 13 Q85 13 89 16 L94 21 L73 21 Z"];
  const wy = type === "suv" ? 37 : 36;
  const wr = type === "suv" ? 7.2 : 6.6;
  return (
    <svg viewBox="0 0 124 46" className={className}>
      <defs>
        <linearGradient id={`${id}-p`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={paint[0]} />
          <stop offset="1" stopColor={paint[1]} />
        </linearGradient>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5b6b86" />
          <stop offset="1" stopColor="#1b2333" />
        </linearGradient>
        <radialGradient id={`${id}-r`} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#e9edf3" />
          <stop offset=".6" stopColor="#9aa3b3" />
          <stop offset="1" stopColor="#5d6675" />
        </radialGradient>
      </defs>
      <ellipse cx="62" cy={wy + 6} rx="56" ry="3" fill="#0b1033" opacity=".14" />
      <path d={body} fill={`url(#${id}-p)`} />
      <path d={body} fill="none" stroke="#0b1033" strokeOpacity=".12" strokeWidth=".6" />
      {glass.map((g) => (
        <path key={g} d={g} fill={`url(#${id}-g)`} />
      ))}
      <path d={type === "suv" ? "M14 24 Q60 20 112 23" : "M12 27 Q60 24 112 27"} stroke="#fff" strokeOpacity=".55" strokeWidth=".8" fill="none" />
      <rect x={type === "suv" ? 110 : 109} y={type === "suv" ? 22 : 25} width="5" height="2.4" rx="1.2" fill="#fff6d8" />
      {[type === "suv" ? 30 : 28, 94].map((x) => (
        <g key={x}>
          <circle cx={x} cy={wy} r={wr} fill="#14161c" />
          <circle cx={x} cy={wy} r={wr * 0.58} fill={`url(#${id}-r)`} />
          <circle cx={x} cy={wy} r={wr * 0.16} fill="#3c4350" />
        </g>
      ))}
    </svg>
  );
}

/* ─────────────────────────── AGS Automotive ─────────────────────────── */

const AUTO_ACCENT = "#2F5BFF";
/**
 * Car photos from Unsplash (free to use under the Unsplash License, incl. commercial use).
 * Credits: white Volvo SUV — Florian van Duyn; white sedan — Jason Garcia;
 * white pickup — Hermes Rivera; white SUV on dirt road — Hyundai Motor Group.
 * If a photo can't load, a drawn car shows instead.
 */
const u = (id: string, w = 800) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
const vehicles = [
  { alt: "White SUV parked beside a mountain road", id: "photo-1506244856291-8910ea843e81", type: "suv" as const, paint: ["#f6f8fb", "#b9c2d2"] },
  { alt: "White crew cab pickup truck parked in daylight", id: "photo-1621786805936-65e5e163c1e9", type: "suv" as const, paint: ["#f6f8fb", "#c3cad6"] },
  { alt: "White sedan under green trees", id: "photo-1560267806-265372a71e48", type: "sedan" as const, paint: ["#f6f8fb", "#c3cad6"] },
];
/**
 * Photos shown in the laptop's Inventory panel (addresses supplied by AGS).
 * The two cdn-website.com images are cut-outs with a transparent background,
 * so they're shown whole ("contain") on the panel's light backdrop.
 */
const laptopVehicles = [
  { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0OvGD_qFd3Wq0I0OuxvqBgqRmCzZN-Q_mMjy3iRy2EIPNK8QPTOnIScCT&s=10", alt: "Vehicle in stock", type: "suv" as const, paint: ["#f6f8fb", "#b9c2d2"], fit: "cover" as const },
  { src: "https://irp.cdn-website.com/c3b13407/dms3rep/multi/opt/freigestellt-porsche-rot-640w.png", alt: "Red Porsche", type: "sedan" as const, paint: ["#f6f8fb", "#c3cad6"], fit: "contain" as const },
  { src: "https://irp.cdn-website.com/c3b13407/dms3rep/multi/opt/hyundai-schatten-v2-640w.png", alt: "Hyundai SUV", type: "suv" as const, paint: ["#f6f8fb", "#c3cad6"], fit: "contain" as const },
];
const featured = { alt: "White SUV driving on a dirt road through autumn forest", img: u("photo-1646728502468-06d9c7b3c2c2", 900) };

/** Real photo with a drawn car shown only while it loads or if it can't load. */
function VehiclePhoto({ src, alt, type, paint, fit = "cover", className = "" }: { src: string; alt: string; type: "suv" | "sedan"; paint: string[]; fit?: "cover" | "contain"; className?: string }) {
  const [state, setState] = useState<"loading" | "ok" | "error">("loading");
  return (
    <div className={`relative grid place-items-center overflow-hidden ${fit === "contain" ? "bg-white ring-1 ring-inset ring-[#e8ecf4]" : "bg-gradient-to-b from-[#eef2f9] to-[#dfe5f0]"} ${className}`}>
      {state !== "ok" && <CarArt type={type} paint={paint} className="w-[86%]" />}
      {state !== "error" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={(el) => {
            // the image may finish loading before React attaches onLoad (cached / SSR)
            if (el && el.complete && state === "loading") setState(el.naturalWidth ? "ok" : "error");
          }}
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          className={`absolute inset-0 h-full w-full ${fit === "contain" ? "object-contain p-1" : "object-cover object-[50%_38%]"} ${state === "ok" ? "" : "opacity-0"}`}
          onLoad={() => setState("ok")}
          onError={() => setState("error")}
        />
      )}
    </div>
  );
}

export function AutoScreen() {
  return (
    <Shell
      accent={AUTO_ACCENT}
      active={0}
      search="Search anything…"
      brand={
        <span className="flex items-center gap-1.5">
          <LogoMark className="h-[18px] w-[18px]" />
          <span className="text-[10.5px] font-bold tracking-[-0.01em]">Dealership Platform</span>
        </span>
      }
      nav={[
        { label: "Dashboard", Icon: LayoutDashboard },
        { label: "Inventory", Icon: Car },
        { label: "Websites", Icon: Globe },
        { label: "Marketing", Icon: Megaphone },
        { label: "Leads", Icon: Users },
        { label: "Reports", Icon: BarChart3 },
        { label: "Settings", Icon: Settings },
      ]}
    >
      <div className="grid grid-cols-3 gap-2">
        <Kpi label="Active Inventory" value="52" delta="12.5%" Icon={Car} accent={AUTO_ACCENT} />
        <Kpi label="Buyer Leads" value="28" delta="18.3%" Icon={Users} accent={AUTO_ACCENT} />
        <Kpi label="Storefront Views" value="1,240" delta="24.7%" Icon={Globe} accent={AUTO_ACCENT} />
      </div>
      <Panel title="Sales & Lead Analytics" right={<span className="rounded border border-[#e6ebf3] px-1.5 py-[1px] text-[7.5px] text-[#5b6478]">This Month ▾</span>}>
        <BarLine
          accent={AUTO_ACCENT}
          h={64}
          bars={[0.18, 0.26, 0.3, 0.38, 0.52, 0.66, 0.86]}
          line={[0.22, 0.3, 0.34, 0.44, 0.56, 0.68, 0.9]}
          labels={["May 1", "May 5", "May 9", "May 15", "May 19", "May 22", "May 29"]}
        />
      </Panel>
      <Panel title="Inventory" right={<span className="text-[8px] font-semibold" style={{ color: AUTO_ACCENT }}>View All ›</span>}>
        <div className="grid grid-cols-3 gap-2">
          {laptopVehicles.map((v) => (
            <VehiclePhoto key={v.src} src={v.src} alt={v.alt} type={v.type} paint={v.paint} fit={v.fit} className="h-[92px] rounded-md" />
          ))}
        </div>
      </Panel>
    </Shell>
  );
}

export function AutoPhone() {
  return (
    <div className="px-3 pt-3 text-[#0b1033]">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-bold">Our Inventory</p>
        <Search className="h-3.5 w-3.5 text-[#5b6478]" />
      </div>
      <VehiclePhoto src={featured.img} alt={featured.alt} type="suv" paint={["#f6f8fb", "#b9c2d2"]} className="mt-2.5 h-[150px] rounded-2xl shadow-[0_8px_18px_-10px_rgba(16,24,72,.45)]" />
      <div className="mt-2 grid grid-cols-2 gap-1.5">
        {vehicles.slice(0, 2).map((v) => (
          <VehiclePhoto key={v.id} src={u(v.id, 400)} alt={v.alt} type={v.type} paint={v.paint} className="h-[58px] rounded-xl" />
        ))}
      </div>
      <div className="mt-2.5 rounded-xl py-[7px] text-center text-[9px] font-semibold text-white" style={{ background: AUTO_ACCENT }}>
        Book Test Drive
      </div>
    </div>
  );
}

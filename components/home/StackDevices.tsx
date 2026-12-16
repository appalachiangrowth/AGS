/**
 * Realistic device frames (MacBook-style laptop + iPhone-style phone) and the
 * AGS Automotive dealer-platform UI shown on them. Pure HTML/CSS/SVG,
 * so text stays crisp at every size. All numbers are illustrative demo data.
 */
import { useId, type ReactNode } from "react";
import { BarChart3, Bell, Car, Globe, LayoutDashboard, LayoutGrid, Megaphone, Search, Settings, Users } from "lucide-react";
import { LogoMark } from "@/components/ui/Logo";

/* ─────────────────────────── Device frames ─────────────────────────── */

export const LAPTOP = { w: 640, screenW: 616, screenH: 385 };

export function Laptop({ children }: { children: ReactNode }) {
  return (
    <div className="relative" style={{ width: LAPTOP.w }}>
      {/* lid */}
      <div className="relative rounded-[20px] bg-gradient-to-b from-[#2a2d35] to-[#121419] p-[12px] shadow-[0_40px_80px_-30px_rgba(16,24,72,.55),0_0_0_1px_rgba(255,255,255,.06)_inset]">
        <span className="absolute left-1/2 top-[4px] h-[4px] w-[4px] -translate-x-1/2 rounded-full bg-[#3a3f4a] ring-1 ring-[#555b68]" />
        <div className="relative overflow-hidden rounded-[8px] bg-white" style={{ width: LAPTOP.screenW, height: LAPTOP.screenH }}>
          {children}
          {/* glass reflection */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,.18)_0%,transparent_28%)]" />
        </div>
      </div>
      {/* hinge + base */}
      <div className="relative mx-auto h-[10px] w-[96%] bg-gradient-to-b from-[#9aa2b4] to-[#c9cfdb]" />
      <div className="relative -mx-[44px] h-[16px] rounded-b-[18px] bg-gradient-to-b from-[#dfe3eb] via-[#c4cad6] to-[#9aa2b2] shadow-[0_18px_30px_-12px_rgba(16,24,72,.45)]">
        <span className="absolute left-1/2 top-0 h-[6px] w-[110px] -translate-x-1/2 rounded-b-[8px] bg-[#aab1c0]" />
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
const featured = { alt: "White SUV driving on a dirt road through autumn forest", img: u("photo-1646728502468-06d9c7b3c2c2", 900) };

/** Real photo with a drawn-car fallback underneath (shown if the photo can't load). */
function VehiclePhoto({ src, alt, type, paint, className = "" }: { src: string; alt: string; type: "suv" | "sedan"; paint: string[]; className?: string }) {
  return (
    <div className={`relative grid place-items-center overflow-hidden bg-gradient-to-b from-[#eef2f9] to-[#dfe5f0] ${className}`}>
      <CarArt type={type} paint={paint} className="w-[86%]" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover object-[50%_38%]"
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
      />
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
          {vehicles.map((v) => (
            <VehiclePhoto key={v.id} src={u(v.id)} alt={v.alt} type={v.type} paint={v.paint} className="h-[92px] rounded-md" />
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

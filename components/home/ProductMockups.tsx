/**
 * Original UI mockups for each product, built with HTML/CSS only (no images to load).
 * They are illustrative previews — swap in real screenshots later if you prefer.
 */

function Window({ children, title, className = "" }: { children: React.ReactNode; title: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-white/15 bg-white shadow-[0_40px_80px_-30px_rgba(0,0,0,.6)] ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-line bg-mist px-3.5 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 truncate rounded-md bg-white px-2.5 py-0.5 font-mono text-[10px] text-ink-soft">{title}</span>
      </div>
      {children}
    </div>
  );
}

function CarGlyph({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 64 32" className="h-6 w-12" aria-hidden>
      <path d="M6 22c0-4 2-6 6-7l8-6c2-1.5 4-2 7-2h10c3 0 5 1 7 3l5 5c5 .5 9 2.5 9 7v2H6Z" fill={color} />
      <circle cx="18" cy="24" r="4.5" fill="#0a0a0f" />
      <circle cx="46" cy="24" r="4.5" fill="#0a0a0f" />
      <path d="M24 10h10v6H18Zm13 0h5l5 6H37Z" fill="#fff" opacity=".7" />
    </svg>
  );
}

export function AutomotiveMock() {
  const rows = [
    { name: "2021 Sport SUV", price: "$28,450", c: "#5b4cff", tag: "Marketplace", tagC: "bg-brand/10 text-brand" },
    { name: "2019 Sedan LX", price: "$17,900", c: "#ff6a3d", tag: "CarGurus", tagC: "bg-orange/10 text-orange" },
    { name: "2022 Pickup 4x4", price: "$36,200", c: "#0e7c5a", tag: "Live", tagC: "bg-ridge/10 text-ridge" },
    { name: "2020 Hatchback", price: "$14,750", c: "#a960ee", tag: "Draft", tagC: "bg-ink/5 text-ink-soft" },
  ];
  return (
    <Window title="dealer.appalachiangrowthsolutions.com/inventory">
      <div className="flex">
        <div className="hidden w-12 flex-col items-center gap-3 border-r border-line bg-mist/60 py-4 sm:flex">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className={`h-6 w-6 rounded-lg ${i === 1 ? "bg-brand" : "bg-ink/10"}`} />
          ))}
        </div>
        <div className="flex-1 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] text-ink-soft">Inventory</p>
              <p className="text-base font-semibold text-ink">48 vehicles</p>
            </div>
            <span className="rounded-full bg-brand px-3 py-1.5 text-[11px] font-medium text-white">+ Add vehicle</span>
          </div>
          <div className="mt-3 space-y-2">
            {rows.map((r) => (
              <div key={r.name} className="flex items-center gap-3 rounded-xl border border-line px-3 py-2">
                <span className="grid h-9 w-14 place-items-center rounded-lg bg-mist">
                  <CarGlyph color={r.c} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12px] font-medium text-ink">{r.name}</p>
                  <p className="text-[11px] text-ink-soft">{r.price}</p>
                </div>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${r.tagC}`}>{r.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Window>
  );
}

export function TabibistanMock() {
  return (
    <div className="mx-auto w-[250px] rounded-[38px] border-[7px] border-[#0b0f1a] bg-white shadow-[0_40px_80px_-30px_rgba(0,0,0,.7)]">
      <div className="overflow-hidden rounded-[30px]">
        <div className="bg-gradient-to-br from-ridge to-[#14b8a6] px-4 pb-6 pt-5 text-white">
          <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-black/30" />
          <p className="text-[11px] opacity-80">Good evening</p>
          <p className="text-[15px] font-semibold leading-tight">How can we help today?</p>
        </div>
        <div className="-mt-4 space-y-2.5 px-3 pb-4">
          <div className="flex items-center gap-2.5 rounded-2xl bg-white p-3 shadow-float">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-sky to-brand text-[11px] font-semibold text-white">Dr</span>
            <div className="flex-1">
              <p className="text-[12px] font-semibold text-ink">Consult a doctor</p>
              <p className="flex items-center gap-1 text-[10px] text-ridge">
                <span className="h-1.5 w-1.5 rounded-full bg-ridge" /> Online now
              </p>
            </div>
            <span className="rounded-full bg-ink px-2.5 py-1 text-[10px] text-white">Call</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {["Pain relief", "Vitamins"].map((n, i) => (
              <div key={n} className="rounded-2xl border border-line p-2.5">
                <div className={`mb-2 grid h-10 place-items-center rounded-xl ${i ? "bg-amber/15" : "bg-pink/10"}`}>
                  <span className={`h-3 w-7 rounded-full ${i ? "bg-gradient-to-r from-amber to-orange" : "bg-gradient-to-r from-pink to-violet"}`} />
                </div>
                <p className="text-[10.5px] font-medium text-ink">{n}</p>
                <p className="text-[10px] text-ink-soft">Rx ready · Add +</p>
              </div>
            ))}
          </div>
          <div className="rounded-2xl bg-mist p-3">
            <p className="text-[10px] font-medium text-ink-soft">WhatsApp verification code</p>
            <div className="mt-2 flex gap-1.5">
              {["4", "8", "1", "9", "", ""].map((d, i) => (
                <span key={i} className={`grid h-7 w-7 place-items-center rounded-lg border text-[12px] font-semibold ${d ? "border-ridge/40 bg-white text-ink" : "border-line bg-white"}`}>
                  {d}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SportsMock() {
  const times = ["5 PM", "6 PM", "7 PM", "8 PM", "9 PM"];
  const booked = new Set(["0-1", "1-0", "1-3", "2-2", "3-1", "3-4", "4-0", "5-3"]);
  return (
    <Window title="book.indoorgolf · Tonight">
      <div className="p-4">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[11px] text-ink-soft">Simulator bays</p>
            <p className="text-base font-semibold text-ink">Pick your tee time</p>
          </div>
          <span className="rounded-full bg-pink/10 px-2.5 py-1 text-[10px] font-medium text-pink">6 bays</span>
        </div>
        <div className="mt-3 grid grid-cols-[42px_repeat(5,1fr)] gap-1.5 text-[10px]">
          <span />
          {times.map((t) => (
            <span key={t} className="text-center text-ink-soft">
              {t}
            </span>
          ))}
          {[0, 1, 2, 3, 4, 5].map((b) => (
            <div key={b} className="contents">
              <span className="self-center font-medium text-ink">Bay {b + 1}</span>
              {times.map((_, t) => {
                const k = `${b}-${t}`;
                const selected = k === "2-3";
                return (
                  <span
                    key={k}
                    className={`h-6 rounded-md ${
                      selected ? "bg-gradient-to-r from-pink to-orange shadow-[0_0_0_3px_rgba(255,61,154,.2)]" : booked.has(k) ? "bg-ink/10" : "border border-line bg-white"
                    }`}
                  />
                );
              })}
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between rounded-xl bg-ink px-3 py-2.5 text-white">
          <span className="text-[11px]">Bay 3 · 8:00 PM · 60 min</span>
          <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold text-ink">Confirm</span>
        </div>
      </div>
    </Window>
  );
}

export function RugsMock() {
  const rugs = [
    { n: "Heriz Classic", p: "$640", bg: "repeating-linear-gradient(45deg,#7a1f2b 0 8px,#a8323e 8px 16px),#7a1f2b" },
    { n: "Ridge Kilim", p: "$420", bg: "repeating-linear-gradient(90deg,#0e7c5a 0 10px,#f1e3c6 10px 14px,#ff6a3d 14px 20px,#f1e3c6 20px 24px)" },
    { n: "Indigo Moroccan", p: "$510", bg: "repeating-conic-gradient(from 45deg,#1a1f71 0 25%,#f6f9fc 0 50%) 0 0/18px 18px" },
    { n: "Sunset Runner", p: "$290", bg: "linear-gradient(90deg,#ffb800,#ff6a3d,#ff3d9a,#a960ee)" },
  ];
  return (
    <Window title="agsrugs.com/collections/new">
      <div className="grid grid-cols-2 gap-3 p-4">
        {rugs.map((r) => (
          <div key={r.n}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl p-2" style={{ background: "#f6f2ea" }}>
              <div className="h-full w-full rounded-md shadow-[inset_0_0_0_4px_rgba(255,255,255,.5)]" style={{ background: r.bg }} />
              <span className="absolute right-3 top-3 grid h-5 w-5 place-items-center rounded-full bg-white text-[10px] text-pink">♥</span>
            </div>
            <p className="mt-1.5 text-[11.5px] font-medium text-ink">{r.n}</p>
            <p className="text-[11px] text-ink-soft">{r.p}</p>
          </div>
        ))}
      </div>
    </Window>
  );
}

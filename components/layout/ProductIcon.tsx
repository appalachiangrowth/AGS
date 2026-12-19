import { Car, CarFront, Stethoscope, Flag, ShoppingBag, Search, Monitor, Megaphone, Bot, Gauge } from "lucide-react";

const map = {
  automotive: { Icon: Car, bg: "from-[#2F5BFF] to-[#5C8DFF]" },
  tabibistan: { Icon: Stethoscope, bg: "from-[#0E9BE8] to-[#4CCBFB]" },
  sports: { Icon: Flag, bg: "from-[#5B45F5] to-[#9C8BFF]" },
  rugs: { Icon: ShoppingBag, bg: "from-[#8A4DEB] to-[#C59BFF]" },
  seo: { Icon: Search, bg: "from-[#2F5BFF] to-[#5C8DFF]" },
  web: { Icon: Monitor, bg: "from-[#5B45F5] to-[#9C8BFF]" },
  marketing: { Icon: Megaphone, bg: "from-[#0E9BE8] to-[#4CCBFB]" },
  ai: { Icon: Bot, bg: "from-[#8A4DEB] to-[#C59BFF]" },
  peerless: { Icon: CarFront, bg: "from-[#2F5BFF] to-[#5C8DFF]" },
  happy: { Icon: Gauge, bg: "from-[#0E9BE8] to-[#4CCBFB]" },
  golf: { Icon: Flag, bg: "from-[#1F4FD8] to-[#6F9BFF]" },
} as const;

/** Real brand logos: these keys show their logo on a white tile in place of the icon. */
const logos: Record<string, { src: string; alt: string }> = {
  automotive: { src: "/brand/ags-automotive-logo.webp", alt: "AGS Automotive" },
  tabibistan: { src: "/clients/tabibistan.webp", alt: "Tabibistan" },
  sports: { src: "/clients/salem-golf-zone.webp", alt: "Salem Golf Zone" },
  golf: { src: "/clients/salem-golf-zone.webp", alt: "Salem Golf Zone" },
  peerless: { src: "/clients/peerless-auto-sales.webp", alt: "Peerless Auto Sales" },
  happy: { src: "/clients/happy-motors.webp", alt: "Happy Motors" },
};

export function ProductIcon({ k, size = "md" }: { k: string; size?: "md" | "lg" }) {
  const logo = logos[k];
  if (logo) {
    const tile = size === "lg" ? "h-14 w-[92px] rounded-2xl p-1.5" : "h-12 w-[76px] rounded-xl p-1";
    return (
      <span className={`grid shrink-0 place-items-center border border-line/80 bg-white shadow-soft ${tile}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo.src} alt="" aria-hidden className="h-full w-full object-contain" draggable={false} />
      </span>
    );
  }
  const entry = map[k as keyof typeof map] ?? map.automotive;
  const { Icon } = entry;
  const box = size === "lg" ? "h-12 w-12 rounded-2xl" : "h-10 w-10 rounded-xl";
  return (
    <span className={`grid shrink-0 place-items-center bg-gradient-to-br text-white shadow-soft ${entry.bg} ${box}`}>
      <Icon className={size === "lg" ? "h-6 w-6" : "h-5 w-5"} strokeWidth={1.8} />
    </span>
  );
}

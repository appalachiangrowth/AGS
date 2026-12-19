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

export function ProductIcon({ k, size = "md" }: { k: string; size?: "md" | "lg" }) {
  const entry = map[k as keyof typeof map] ?? map.automotive;
  const { Icon } = entry;
  const box = size === "lg" ? "h-12 w-12 rounded-2xl" : "h-10 w-10 rounded-xl";
  return (
    <span className={`grid shrink-0 place-items-center bg-gradient-to-br text-white shadow-soft ${entry.bg} ${box}`}>
      <Icon className={size === "lg" ? "h-6 w-6" : "h-5 w-5"} strokeWidth={1.8} />
    </span>
  );
}

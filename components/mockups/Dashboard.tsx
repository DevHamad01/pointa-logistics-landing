import Image from "next/image";
import clsx from "clsx";
import {
  Bell,
  Box,
  CalendarDays,
  ChevronDown,
  Clock3,
  FileText,
  LayoutGrid,
  Lock,
  Maximize2,
  Minus,
  Navigation,
  Package,
  Phone,
  Plus,
  Search,
  Settings,
  ShoppingBag,
  Signal,
  Truck,
  Weight,
} from "lucide-react";
import { LogoMark } from "@/components/ui/Logo";
import { vehicles } from "@/lib/content";
import { assets } from "@/lib/assets";

export const DASHBOARD_W = 1280;
export const DASHBOARD_H = 780;

const tabs = [
  { label: "Overview", icon: LayoutGrid },
  { label: "Vehicle Load", icon: Truck, active: true },
  { label: "Orders", icon: ShoppingBag },
  { label: "Documents", icon: FileText },
  { label: "Schedule", icon: CalendarDays },
];

/** Static markup of the Pointa app. Animated from the Platform section via data attributes. */
export default function Dashboard() {
  return (
    <div className="h-full w-full rounded-[28px] bg-ink p-[7px] shadow-[0_60px_120px_-40px_rgb(0_0_0/0.45)]">
      <div className="flex h-full overflow-hidden rounded-[22px] bg-white text-ink">
        {/* Sidebar */}
        <aside className="flex w-[58px] shrink-0 flex-col items-center gap-5 border-r border-line py-5 text-muted">
          <span className="flex gap-[3px]">
            <span className="size-[7px] rounded-full bg-bad" />
            <span className="size-[7px] rounded-full bg-warn" />
            <span className="size-[7px] rounded-full bg-ok" />
          </span>
          <LayoutGrid className="mt-3 size-[17px]" />
          <Plus className="size-[17px]" />
          <Package className="size-[17px]" />
          <Clock3 className="size-[17px]" />
          <div className="mt-auto flex flex-col items-center gap-5">
            <Settings className="size-[17px]" />
            <span className="relative size-8 overflow-hidden rounded-full ring-2 ring-brand/30">
              <Image src={assets.avatarUser.src} alt={assets.avatarUser.alt} fill sizes="32px" className="object-cover" />
            </span>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          {/* Top bar */}
          <header className="flex h-[58px] shrink-0 items-center gap-3 border-b border-line px-5">
            <span className="flex items-center gap-1">
              <LogoMark className="size-[18px]" />
              <span className="font-display text-[16px] font-medium tracking-[-0.04em]">pointa</span>
            </span>
            <nav className="ml-4 flex items-center gap-1">
              {tabs.map(({ label, icon: Icon, active }) => (
                <span
                  key={label}
                  className={clsx(
                    "flex h-8 items-center gap-1.5 rounded-full px-3 text-[12px]",
                    active ? "bg-brand text-white" : "text-muted",
                  )}
                >
                  <Icon className="size-[13px]" />
                  {label}
                </span>
              ))}
            </nav>
            <span className="mx-auto flex h-8 items-center gap-1.5 rounded-full bg-card px-4 text-[11px] text-muted">
              <Lock className="size-3" /> pointa.com
            </span>
            <span className="flex h-8 w-[180px] items-center gap-2 rounded-full border border-line px-3 text-[11px] text-faint">
              <Search className="size-3.5" /> Quick search
            </span>
            <span className="grid size-8 place-items-center rounded-full border border-line">
              <Bell className="size-3.5" />
            </span>
          </header>

          {/* Body */}
          <div className="grid min-h-0 flex-1 grid-cols-[1fr_340px] gap-4 p-4">
            {/* Vehicle stage */}
            <div data-dash-panel className="relative overflow-hidden rounded-[18px] bg-card p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-display text-[30px] leading-none font-medium tracking-[-0.03em]">Orion Z5</p>
                  <p className="mt-2 text-[11px] text-muted">1340 × 240 × 285 cm</p>
                </div>
                <div className="flex gap-6 text-[10.5px] text-muted">
                  <span>
                    Engine <b className="font-medium text-ink">6D5G</b>
                  </span>
                  <span>
                    Turbine type <b className="font-medium text-ink">eW3</b>
                  </span>
                  <span>
                    Torque <b className="font-medium text-ink">1000–1500 rpm</b>
                  </span>
                </div>
              </div>

              <div className="relative mx-auto mt-2 h-[255px] w-[92%]">
                <Image src={assets.heroTruck.src} alt="" fill sizes="700px" className="object-contain" />
              </div>

              {/* Load slider */}
              <div className="absolute right-6 bottom-6 left-6 flex items-center gap-4">
                <span className="text-[11px] text-muted">Load</span>
                <div className="relative h-[6px] flex-1 rounded-full bg-white">
                  <div data-dash-load className="absolute inset-y-0 left-0 w-[83%] rounded-full bg-gradient-to-r from-warn to-brand" />
                  <span
                    data-dash-knob
                    className="absolute top-1/2 left-[83%] size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-brand bg-white shadow"
                  />
                </div>
                <span className="font-display text-[22px] leading-none font-medium tracking-[-0.03em]">
                  83<span className="text-[11px] text-faint">%</span>
                </span>
              </div>

              <div className="absolute top-1/2 right-4 flex -translate-y-1/2 flex-col gap-1.5">
                {[Plus, Minus, Maximize2].map((Icon, i) => (
                  <span key={i} className="grid size-7 place-items-center rounded-full bg-white text-muted shadow-sm">
                    <Icon className="size-3" />
                  </span>
                ))}
              </div>
            </div>

            {/* Right rail */}
            <div className="flex min-h-0 flex-col gap-3">
              {/* GPS */}
              <div data-dash-panel className="relative h-[150px] shrink-0 overflow-hidden rounded-[18px] bg-panel-2 text-white">
                <Image src={assets.mapDark.src} alt={assets.mapDark.alt} fill sizes="340px" className="object-cover opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
                <div className="relative flex items-center justify-between p-3 text-[10px]">
                  <span className="font-medium">Orion Z5</span>
                  <span className="flex gap-1.5">
                    <span className="flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 backdrop-blur">
                      <Navigation className="size-2.5" /> GPS
                    </span>
                    <span className="flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 backdrop-blur">
                      <Signal className="size-2.5" /> LTE
                    </span>
                  </span>
                </div>
                <span className="absolute top-[52%] left-[46%]">
                  <span className="absolute inset-0 animate-ping rounded-full bg-brand/60" />
                  <span className="relative block size-3 rounded-full border-2 border-white bg-brand" />
                </span>
                <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-white/10 px-2 py-0.5 text-[10px] backdrop-blur">
                  <span className="size-1.5 rounded-full bg-ok" /> Online
                </span>
              </div>

              {/* Customer */}
              <div data-dash-panel className="flex shrink-0 items-center gap-3 rounded-[16px] border border-line p-3">
                <span className="relative size-9 overflow-hidden rounded-full">
                  <Image src={assets.avatarCustomer.src} alt={assets.avatarCustomer.alt} fill sizes="36px" className="object-cover" />
                </span>
                <div className="text-[11px] leading-tight">
                  <p className="font-medium">Elena Moretti</p>
                  <p className="text-faint">Customer</p>
                </div>
                <span className="ml-auto grid size-7 place-items-center rounded-full bg-card">
                  <Phone className="size-3" />
                </span>
              </div>

              {/* Added loads */}
              <div data-dash-panel className="shrink-0 rounded-[16px] border border-line p-3">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-medium">Added Loads</span>
                  <ChevronDown className="size-3.5 text-faint" />
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {[
                    { img: assets.pallet, name: "Wide Euro pallet", meta: "120 × 100 cm · 24 pcs" },
                    { img: assets.isoContainer, name: "ISO containers", meta: "20 ft · 2 pcs" },
                  ].map((l) => (
                    <div key={l.name} className="rounded-[12px] bg-card p-2">
                      <div className="relative h-[46px]">
                        <Image src={l.img.src} alt={l.img.alt} fill sizes="140px" className="object-contain" />
                      </div>
                      <p className="mt-1.5 text-[10px] font-medium">{l.name}</p>
                      <p className="text-[9px] text-faint">{l.meta}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sections */}
              <div data-dash-panel className="grid min-h-0 flex-1 grid-cols-2 gap-2">
                <div className="flex flex-col justify-between rounded-[16px] bg-brand p-3 text-white">
                  <span className="text-[10px] text-white/80">Section 1</span>
                  <span className="font-display text-[30px] leading-none font-medium tracking-[-0.04em]">
                    72<span className="text-[11px] text-white/70">%</span>
                  </span>
                  <span className="text-[9.5px] text-white/80">4200 kg · 12 cm</span>
                </div>
                <div className="flex flex-col justify-between rounded-[16px] border border-line p-3">
                  <span className="text-[10px] text-faint">Section 2</span>
                  <span className="font-display text-[30px] leading-none font-medium tracking-[-0.04em]">
                    94<span className="text-[11px] text-faint">%</span>
                  </span>
                  <span className="text-[9.5px] text-faint">5700 kg · 24 cm</span>
                </div>
              </div>
            </div>
          </div>

          {/* Vehicle list */}
          <div data-dash-panel className="shrink-0 border-t border-line px-4 pt-3 pb-4">
            <div className="flex items-center gap-2 text-[12px] font-medium">
              Vehicle list
              <span className="grid size-[18px] place-items-center rounded-full bg-brand text-[9px] text-white">
                {vehicles.length}
              </span>
            </div>
            <div className="mt-3 grid grid-cols-7 gap-2.5">
              {vehicles.map((v) => {
                const active = v.name === "Orion Z5";
                return (
                  <div
                    key={v.name}
                    data-dash-vehicle
                    className={clsx(
                      "rounded-[14px] border p-2.5",
                      active ? "border-brand bg-white shadow-[0_10px_24px_-14px_rgb(255_90_31/0.7)]" : "border-line bg-card/60",
                    )}
                  >
                    <p className="text-[10.5px] font-medium">{v.name}</p>
                    <div className="mt-1 flex items-end justify-between gap-1">
                      <div className="space-y-0.5 text-[8px] text-faint">
                        <p className="flex items-center gap-1">
                          <Box className="size-2.5" /> {v.dims.replace(/ /g, "")}
                        </p>
                        <p className="flex items-center gap-1">
                          <Weight className="size-2.5" /> {v.weight}
                        </p>
                      </div>
                    </div>
                    <div className="relative mt-1.5 h-[54px]">
                      <Image src={assets.truckFront.src} alt="" fill sizes="80px" className="object-contain" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

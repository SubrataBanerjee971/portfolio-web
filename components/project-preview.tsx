"use client"

import type { Project } from "@/lib/data"

export function ProjectPreview({
  variant,
  compact = false,
}: {
  variant: Project["previewVariant"]
  compact?: boolean
}) {
  if (variant === "social") {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-xl border border-black/[0.06] bg-gradient-to-br from-[#f7fee7] via-white to-[#ecfccb] p-3 text-ink shadow-inner">
        <div className="mb-2.5 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#84cc16]" />
            <span className="text-[10px] font-bold tracking-tight">PulseConnect</span>
          </div>
          <div className="flex gap-1">
            <span className="rounded-full bg-[#d9f99d] px-2 py-0.5 text-[8px] font-semibold text-[#365314]">
              MERN Live
            </span>
          </div>
        </div>
        <div className="grid grid-cols-12 gap-2">
          <div className="col-span-7 space-y-2">
            <div className="rounded-lg border border-black/[0.05] bg-white p-2 shadow-sm">
              <div className="mb-1.5 flex items-center gap-1.5">
                <div className="h-4 w-4 rounded-full bg-[#bef264]" />
                <div className="h-2 w-14 rounded bg-neutral-200" />
              </div>
              <div className="space-y-1">
                <div className="h-1.5 w-full rounded bg-neutral-100" />
                <div className="h-1.5 w-4/5 rounded bg-neutral-100" />
              </div>
            </div>
            {!compact && (
              <div className="rounded-lg border border-black/[0.05] bg-white p-2 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[8px] font-semibold text-neutral-500">Feed Activity</span>
                  <span className="text-[8px] font-mono text-[#65a30d]">+24%</span>
                </div>
                <div className="mt-1.5 flex items-end gap-1 h-7">
                  {[40, 65, 50, 85, 70, 95].map((h, i) => (
                    <div
                      key={i}
                      style={{ height: `${h}%` }}
                      className="flex-1 rounded-sm bg-[#a3e635]/80"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="col-span-5 rounded-lg bg-ink p-2 text-white">
            <span className="text-[8px] font-mono uppercase text-[#b8ff3b]">Mini Games</span>
            <p className="mt-1 text-[9px] font-semibold leading-tight">Arcade Hub</p>
            <div className="mt-2 grid grid-cols-2 gap-1">
              <div className="h-6 rounded bg-white/10" />
              <div className="h-6 rounded bg-[#b8ff3b]/30" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (variant === "gaushala") {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-xl border border-black/[0.06] bg-gradient-to-br from-[#f0fdf4] via-white to-[#dcfce7] p-3 text-ink shadow-inner">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-roxaine italic text-xs font-semibold text-[#166534]">
            Gaushala Sanctuary
          </span>
          <span className="rounded-full bg-[#166534] px-2 py-0.5 text-[8px] text-white">
            Donate
          </span>
        </div>
        <div className="rounded-lg bg-gradient-to-r from-[#14532d] to-[#166534] p-2.5 text-white">
          <p className="text-[8px] uppercase tracking-wider text-[#bbf7d0]">USA Initiative</p>
          <p className="mt-0.5 text-[11px] font-semibold leading-snug">
            Compassionate Care &amp; Shelter
          </p>
          <div className="mt-2 flex gap-1.5">
            <span className="rounded-full bg-[#bbf7d0] px-2 py-0.5 text-[7px] font-semibold text-[#14532d]">
              Explore Story
            </span>
          </div>
        </div>
        {!compact && (
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {[
              { k: "100%", v: "Responsive" },
              { k: "USA", v: "Client" },
              { k: "Fast", v: "Frontend" },
            ].map((item) => (
              <div
                key={item.k}
                className="rounded-md border border-black/[0.05] bg-white p-1.5 text-center"
              >
                <div className="text-[9px] font-bold text-[#15803d]">{item.k}</div>
                <div className="text-[7px] text-neutral-500">{item.v}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    )
  }

  if (variant === "attendance") {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-xl border border-black/[0.06] bg-gradient-to-br from-[#f0f9ff] via-white to-[#e0f2fe] p-3 text-ink shadow-inner">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[10px] font-bold text-[#0369a1]">CampusTrack</span>
          <div className="flex gap-1">
            <span className="rounded bg-[#bae6fd] px-1.5 py-0.5 text-[7px] font-semibold text-[#0c4a6e]">
              Teacher
            </span>
            <span className="rounded bg-white px-1.5 py-0.5 text-[7px] font-semibold text-neutral-600 border border-black/5">
              Student
            </span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1.5 mb-2">
          <div className="rounded-lg bg-white p-1.5 border border-black/[0.05]">
            <div className="text-[7px] text-neutral-400">Overall</div>
            <div className="text-xs font-bold text-[#0284c7]">92.4%</div>
          </div>
          <div className="rounded-lg bg-white p-1.5 border border-black/[0.05]">
            <div className="text-[7px] text-neutral-400">Classes</div>
            <div className="text-xs font-bold text-ink">48</div>
          </div>
          <div className="rounded-lg bg-white p-1.5 border border-black/[0.05]">
            <div className="text-[7px] text-neutral-400">Notices</div>
            <div className="text-xs font-bold text-[#16a34a]">New</div>
          </div>
        </div>
        {!compact && (
          <div className="space-y-1 rounded-lg bg-white p-2 border border-black/[0.05]">
            {[
              { sub: "Data Structures", pct: "94%" },
              { sub: "DBMS & SQL", pct: "89%" },
            ].map((row) => (
              <div key={row.sub} className="flex items-center justify-between text-[8px]">
                <span className="font-medium text-neutral-700">{row.sub}</span>
                <span className="font-mono font-semibold text-[#0284c7]">{row.pct}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl border border-black/[0.06] bg-gradient-to-br from-[#fffbeb] via-white to-[#fef3c7] p-3 text-ink shadow-inner">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[10px] font-bold text-[#b45309]">GlowPOS Inventory</span>
        <span className="rounded-full bg-ink px-2 py-0.5 text-[7px] font-mono text-[#fcd34d]">
          SCAN READY
        </span>
      </div>
      <div className="rounded-lg border border-black/[0.06] bg-white p-2 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[8px] text-neutral-400">Barcode Scanner Sync</div>
            <div className="text-[10px] font-bold text-ink">SKU #890124-M</div>
          </div>
          <div className="flex h-6 items-center gap-[1.5px] rounded bg-neutral-100 px-1.5">
            {[2, 1, 3, 1, 2, 1, 2, 3, 1].map((w, i) => (
              <span
                key={i}
                style={{ width: `${w}px` }}
                className="h-3.5 bg-ink"
              />
            ))}
          </div>
        </div>
      </div>
      {!compact && (
        <div className="mt-2 flex items-center justify-between rounded-lg bg-ink px-2.5 py-1.5 text-white">
          <span className="text-[8px] text-neutral-300">Invoice Total</span>
          <span className="font-mono text-[10px] font-bold text-[#fcd34d]">₹2,480.00</span>
        </div>
      )}
    </div>
  )
}

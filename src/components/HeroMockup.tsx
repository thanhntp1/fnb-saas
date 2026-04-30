"use client";

import { motion } from "framer-motion";

export function HeroMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      {/* glow */}
      <div
        aria-hidden
        className="absolute -inset-8 -z-10 rounded-[40px] bg-gradient-to-tr from-primary/25 via-accent/30 to-transparent blur-3xl"
      />

      {/* Laptop mockup */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-[20px] border border-border bg-white p-2 shadow-2xl shadow-orange-500/10"
      >
        {/* Browser chrome */}
        <div className="flex items-center gap-1.5 px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
          <span className="ml-3 truncate rounded-md bg-background-alt px-2.5 py-1 text-[11px] font-medium text-muted">
            bunbocohai.fudy.app
          </span>
        </div>

        {/* Web body */}
        <div className="rounded-xl bg-gradient-to-b from-background-alt to-white p-4">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <div className="text-base font-extrabold text-secondary">
                Bún Bò Cô Hai
              </div>
              <div className="text-[11px] text-muted">Mở cửa · Giao 30 phút</div>
            </div>
            <div className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary">
              Khuyến mãi 20%
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {[
              { name: "Bún bò đặc biệt", price: "65k", emoji: "🍜" },
              { name: "Bún bò tái nạm", price: "55k", emoji: "🥣" },
              { name: "Trà tắc", price: "15k", emoji: "🧋" },
              { name: "Chả cuốn", price: "25k", emoji: "🥢" },
            ].map((p) => (
              <div
                key={p.name}
                className="rounded-xl border border-border bg-white p-2.5 shadow-sm"
              >
                <div className="mb-1.5 grid h-16 place-items-center rounded-lg bg-background-alt text-2xl">
                  {p.emoji}
                </div>
                <div className="truncate text-xs font-semibold text-foreground">
                  {p.name}
                </div>
                <div className="mt-0.5 flex items-center justify-between">
                  <span className="text-xs font-bold text-primary">{p.price}</span>
                  <button className="rounded-full bg-primary px-2 py-1 text-[10px] font-semibold text-white">
                    + Thêm
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between rounded-xl bg-secondary px-3 py-2.5 text-white">
            <span className="text-xs font-medium">3 món · 145.000đ</span>
            <span className="text-xs font-bold">Đặt ngay →</span>
          </div>
        </div>
      </motion.div>

      {/* Phone mockup floating - Affiliate dashboard */}
      <motion.div
        initial={{ opacity: 0, y: 24, rotate: 6 }}
        animate={{ opacity: 1, y: 0, rotate: 6 }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -bottom-10 -right-4 w-[180px] rotate-6 rounded-[26px] border-[6px] border-secondary bg-white shadow-2xl shadow-blue-900/30 sm:-right-6 sm:w-[210px] md:-bottom-14 md:-right-10 md:w-[230px]"
      >
        <div className="rounded-[20px] bg-gradient-to-br from-secondary to-[#003a6a] p-3 text-white">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-wide opacity-80">
              Affiliate · Hôm nay
            </span>
            <span className="text-[10px] opacity-80">●</span>
          </div>
          <div className="text-2xl font-extrabold">2.840.000đ</div>
          <div className="mb-2 text-[10px] text-white/70">
            ↑ 18% so với hôm qua
          </div>
          <div className="space-y-1.5">
            {[
              { name: "@minhanh.food", val: "1.2M", pct: 70 },
              { name: "@an_review", val: "850k", pct: 50 },
              { name: "@chau_eat", val: "490k", pct: 30 },
            ].map((row) => (
              <div key={row.name}>
                <div className="mb-0.5 flex items-center justify-between text-[10px]">
                  <span className="font-medium">{row.name}</span>
                  <span className="opacity-90">{row.val}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/15">
                  <div
                    className="h-full rounded-full bg-accent"
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

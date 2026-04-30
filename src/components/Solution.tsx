import { Plug, Palette, Megaphone } from "lucide-react";
import { Reveal } from "./Reveal";

const steps = [
  {
    n: "01",
    icon: Plug,
    title: "Kết nối KiotViet",
    desc: "Nhập 4 thông tin từ KiotViet → hệ thống tự đồng bộ menu, giá, tồn kho. Không nhập tay sản phẩm.",
    visual: (
      <div className="rounded-xl border border-border bg-white p-4 text-xs">
        <div className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-muted">
          Kết nối KiotViet
        </div>
        <div className="space-y-2">
          {["Retailer", "Client ID", "Client Secret", "Branch"].map((label) => (
            <div key={label} className="flex items-center gap-2">
              <span className="w-20 shrink-0 text-foreground/70">{label}</span>
              <div className="h-7 flex-1 rounded-md bg-background-alt" />
            </div>
          ))}
        </div>
        <div className="mt-3 inline-flex items-center gap-1 rounded-full bg-success/10 px-2.5 py-1 text-[10px] font-semibold text-success">
          ✓ Đã kết nối · 142 sản phẩm
        </div>
      </div>
    ),
  },
  {
    n: "02",
    icon: Palette,
    title: "Chọn theme + Logo",
    desc: "Upload logo + chọn 3 màu thương hiệu → web tenshop.fudy.app sẵn sàng đặt đơn.",
    visual: (
      <div className="rounded-xl border border-border bg-white p-4 text-xs">
        <div className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-muted">
          Theme &amp; brand
        </div>
        <div className="mb-3 flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-base text-white">
            🍜
          </div>
          <div>
            <div className="text-sm font-bold text-secondary">Bún Bò Cô Hai</div>
            <div className="text-[10px] text-muted">bunbocohai.fudy.app</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-8 flex-1 rounded-lg bg-primary" title="Primary" />
          <div className="h-8 flex-1 rounded-lg bg-secondary" title="Secondary" />
          <div className="h-8 flex-1 rounded-lg bg-accent" title="Accent" />
        </div>
      </div>
    ),
  },
  {
    n: "03",
    icon: Megaphone,
    title: "Mời KOL/KOC + Chạy ads",
    desc: "Tạo link affiliate cho từng KOL → dashboard real-time + auto chia commission. Sẵn QR poster + ad copy chạy FB ads 100k–300k/ngày.",
    visual: (
      <div className="rounded-xl border border-border bg-white p-4 text-xs">
        <div className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-muted">
          Affiliate dashboard
        </div>
        <div className="space-y-2">
          {[
            { name: "@minhanh.food", val: "1.2M", pct: 80 },
            { name: "@an_review", val: "850k", pct: 55 },
            { name: "@chau_eat", val: "490k", pct: 30 },
          ].map((row) => (
            <div key={row.name}>
              <div className="mb-1 flex items-center justify-between text-[11px]">
                <span className="font-semibold text-foreground">{row.name}</span>
                <span className="text-foreground/70">{row.val}</span>
              </div>
              <div className="h-1.5 rounded-full bg-background-alt">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${row.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

export function Solution() {
  return (
    <section className="bg-background-alt py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
            Cách hệ thống hoạt động
          </p>
          <h2
            className="font-extrabold tracking-tight text-secondary"
            style={{ fontSize: "clamp(28px, 4vw, 40px)", lineHeight: 1.1 }}
          >
            Chỉ 30 phút — bạn có ngay shop online đồng bộ KiotViet
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3 md:gap-7">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal
                key={s.n}
                delay={i * 0.1}
                className="relative rounded-2xl border border-border bg-white p-6 shadow-sm shadow-orange-500/5 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-orange-500/10"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-4xl font-extrabold text-primary/20">
                    {s.n}
                  </span>
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" strokeWidth={2.2} />
                  </span>
                </div>
                <h3 className="mb-2 text-xl font-bold text-secondary">
                  Bước {i + 1} — {s.title}
                </h3>
                <p className="mb-5 text-sm leading-relaxed text-foreground/75">
                  {s.desc}
                </p>
                {s.visual}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

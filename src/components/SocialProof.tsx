import { Reveal } from "./Reveal";

const stats = [
  { value: "2.600+", label: "đơn / tháng đồng bộ tự động" },
  { value: "30 phút", label: "thời gian onboarding trung bình" },
  { value: "<2%", label: "tỷ lệ lỗi đồng bộ" },
];

const logos = [
  { name: "Bà Xíu Food", emoji: "🥢" },
  { name: "Shop B Đà Nẵng", emoji: "🍜" },
  { name: "Shop C HCM", emoji: "🧋" },
];

export function SocialProof() {
  return (
    <section className="bg-secondary py-16 text-white md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-accent">
            Đã được tin dùng bởi
          </p>
          <h2
            className="font-extrabold tracking-tight"
            style={{ fontSize: "clamp(28px, 4vw, 40px)", lineHeight: 1.1 }}
          >
            Các shop F&amp;B đang lớn nhanh cùng Fudy
          </h2>
        </Reveal>

        <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-4">
          {logos.map((l) => (
            <div
              key={l.name}
              className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 backdrop-blur"
            >
              <span aria-hidden className="text-xl">
                {l.emoji}
              </span>
              <span className="text-sm font-semibold">{l.name}</span>
            </div>
          ))}
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3 md:gap-6">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.08}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur"
            >
              <div className="text-3xl font-extrabold text-accent md:text-4xl">
                {s.value}
              </div>
              <p className="mt-2 text-sm text-white/80">{s.label}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-12 max-w-3xl rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur md:p-8">
          <div className="flex items-start gap-4">
            <div
              aria-hidden
              className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-orange-300 to-rose-400 text-base font-bold text-white"
            >
              CH
            </div>
            <div>
              <p className="text-base leading-relaxed md:text-lg">
                &ldquo;Trước nhập đơn 5 phút, giờ <strong>0 giây</strong>. Tiết kiệm
                2 giờ/ngày, KOL share link bán đều ra.&rdquo;
              </p>
              <p className="mt-3 text-sm text-white/70">
                — Chị Hoa, chủ shop Bún Bò Cô Hai (Đà Nẵng)
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

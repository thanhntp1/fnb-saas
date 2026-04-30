import { Reveal } from "./Reveal";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 gradient-warm"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_60%)]"
      />
      <div className="mx-auto max-w-5xl px-4 py-16 text-center text-white md:px-6 md:py-20">
        <Reveal>
          <h2
            className="mx-auto max-w-3xl text-balance font-extrabold tracking-tight"
            style={{ fontSize: "clamp(28px, 4vw, 44px)", lineHeight: 1.1 }}
          >
            Đừng bỏ lỡ — chỉ 50 shop đầu được khoá giá ưu đãi 24 tháng.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-4 max-w-2xl text-base text-white/90 md:text-lg">
            Đăng ký whitelist hôm nay — chúng tôi liên hệ Zalo trong 24h sau release
            để onboard miễn phí.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <a
            href="#whitelist"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-base font-semibold text-primary shadow-2xl shadow-black/20 transition hover:-translate-y-0.5"
          >
            📝 Đăng ký whitelist ngay
          </a>
        </Reveal>
      </div>
    </section>
  );
}

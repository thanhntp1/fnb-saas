import { Reveal } from "./Reveal";

const pains = [
  {
    icon: "🌀",
    title: "Nhập đơn thủ công vào KiotViet",
    desc: "Mất 5–10 phút mỗi đơn từ Facebook/Zalo, dễ sai sót, khách phải đợi lâu.",
  },
  {
    icon: "🌐",
    title: "Không có web bán hàng riêng",
    desc: "Chỉ có Facebook page — khách quên page là mất khách, không gửi link đặt nhanh được.",
  },
  {
    icon: "📣",
    title: "Muốn chạy affiliate KOL nhưng không biết track",
    desc: "Không biết KOL nào đem lại đơn, không có công cụ tự động chia commission.",
  },
];

export function PainPoints() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
            Vấn đề
          </p>
          <h2
            className="font-extrabold tracking-tight text-secondary"
            style={{ fontSize: "clamp(28px, 4vw, 40px)", lineHeight: 1.1 }}
          >
            Bạn đang gặp những vấn đề này?
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3 md:gap-6">
          {pains.map((p, i) => (
            <Reveal
              key={p.title}
              delay={i * 0.08}
              className="group rounded-2xl border border-border bg-background-alt p-6 transition hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-orange-500/10"
            >
              <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-white text-3xl shadow-sm ring-1 ring-border">
                <span aria-hidden>{p.icon}</span>
              </div>
              <h3 className="mb-2 text-lg font-bold text-secondary">{p.title}</h3>
              <p className="text-sm leading-relaxed text-foreground/75">{p.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

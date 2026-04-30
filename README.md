# Fudy — Landing page

> Fudy — Bán đồ ăn dễ dàng. Whitelist landing page cho SaaS F&B đồng bộ KiotViet + affiliate KOL/KOC.

Stack: Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · Framer Motion · lucide-react · pnpm.

## Run local

```bash
pnpm install
pnpm dev
# → http://localhost:3000
```

Lint & build:

```bash
pnpm lint
pnpm build
pnpm start  # serve production build at :3000
```

## Cấu hình placeholder

File <code>src/lib/site.ts</code> chứa các giá trị config — thay khi cần:

| Field                    | Default            | Ý nghĩa                         |
| ------------------------ | ------------------ | ------------------------------- |
| `brand`                  | `Fudy`             | Tên thương hiệu                 |
| `domain`                 | `fudy.app`         | Domain SaaS chính               |
| `phoneFounder`           | `0969 65 2468`     | Hotline / Zalo founder          |
| `email`                  | `support@fudy.app` | Email hỗ trợ                    |
| `formspreeEndpoint`      | …`/mvzloova`       | FormSpree endpoint              |
| `fbPixelId`              | `<FB_PIXEL_ID>`    | Pixel ID — để Pixel chạy        |
| `ga4MeasurementId`       | `<GA4_MEASUREMENT_ID>` | GA4 Measurement ID         |
| `videoEmbedUrl`          | YouTube placeholder | URL nhúng video demo 60s       |

Khi `fbPixelId` / `ga4MeasurementId` còn là placeholder (`<…>`), script tracking sẽ KHÔNG load — không ảnh hưởng UX.

## Cookie consent (NĐ 13/2023)

Banner cookie hiển thị lần đầu khi truy cập:

- **Chấp nhận tất cả** → cho phép load Pixel + GA4.
- **Chỉ cần thiết** → KHÔNG load tracking.

Lựa chọn lưu trong `localStorage` key `fudy-cookie-consent`.

## Deploy lên Vercel

1. Push branch lên GitHub (đã sẵn `landing-page`).
2. Vào https://vercel.com/new → import repo `thanhntp1/fnb-saas`.
3. Framework Preset: **Next.js**. Root Directory: `./`. Build & Output: mặc định.
4. Bấm **Deploy**.

Mỗi PR sẽ có **Preview Deployment** riêng — link sẽ xuất hiện trên PR.

## Test FormSpree integration

1. Mở landing page (local hoặc preview).
2. Cuộn xuống section **“Đăng ký whitelist”**.
3. Điền:
   - Tên shop: `Test Shop Devin`
   - Tên: `Devin AI`
   - SĐT: `0900000001` (định dạng 10–11 số bắt đầu bằng `0`)
   - Email: email của bạn (FormSpree gửi notification về đây)
   - Khu vực: `Đà Nẵng`
   - POS hiện tại: `KiotViet`
   - Số đơn ước tính: `Dưới 500 đơn`
   - Tick checkbox **Cả gói hoàn chỉnh** + **Đồng ý chính sách bảo mật**
4. Bấm **Đăng ký whitelist**.
5. Kết quả mong đợi:
   - Form hiển thị state thank-you với message hẹn liên hệ Zalo SĐT đã nhập.
   - Email từ FormSpree đến hộp mail đã verify trong dashboard formspree (subject: `🔥 Whitelist signup từ landing page`).
   - Khi banner cookie đã accept-all + Pixel/GA4 ID đã điền: event `Lead` (FB Pixel) + `generate_lead` / `whitelist_signup` (GA4) sẽ fire.

> Lần đầu submit, FormSpree có thể yêu cầu confirm email cho endpoint mới — kiểm tra inbox của owner endpoint.

## Tracking events fired sau submit

```ts
// FB Pixel
fbq('track', 'Lead', { content_name: 'Whitelist Signup', content_category: 'F&B SaaS', value: 0, currency: 'VND' })

// GA4
gtag('event', 'generate_lead', { source: 'landing_whitelist_v1', region, order_volume })
gtag('event', 'whitelist_signup', { source: 'landing_whitelist_v1', region, order_volume })
```

## Roadmap kỹ thuật ngắn

- [ ] Tích hợp Vercel Analytics + Plausible
- [ ] OG image static fallback (hiện dùng `app/opengraph-image.tsx` runtime edge)
- [ ] FB Conversion API server-side (route `/api/fb-capi`)
- [ ] Telegram bot notification cho lead mới (route `/api/notify-signup`)
- [ ] reCAPTCHA v3 invisible (Phase 2 sau khi qua FormSpree free tier)

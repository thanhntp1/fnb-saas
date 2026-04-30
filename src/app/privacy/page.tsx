import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Chính sách bảo mật | ${site.brand}`,
  description: `Chính sách bảo mật của ${site.brand} — tuân thủ Nghị định 13/2023 của Việt Nam.`,
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-20 md:px-6">
      <Link href="/" className="text-sm font-medium text-primary hover:underline">
        ← Về trang chủ
      </Link>
      <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-secondary md:text-4xl">
        Chính sách bảo mật
      </h1>
      <p className="mt-2 text-sm text-muted">
        Cập nhật lần cuối: {new Date().getFullYear()}
      </p>

      <div className="mt-10 space-y-6 text-base leading-relaxed text-foreground/85">
        <p>
          {site.brand} cam kết bảo vệ dữ liệu cá nhân của khách hàng theo Nghị định
          13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân của Việt Nam. Trang này mô tả
          ngắn gọn cách chúng tôi thu thập và xử lý dữ liệu khi bạn đăng ký
          whitelist.
        </p>

        <h2 className="mt-8 text-xl font-bold text-secondary">
          1. Dữ liệu chúng tôi thu thập
        </h2>
        <ul className="list-disc space-y-1.5 pl-6">
          <li>Tên shop, tên người đại diện</li>
          <li>Số điện thoại / Zalo, email</li>
          <li>Khu vực, POS đang dùng, số đơn ước tính</li>
          <li>UTM tracking để đo hiệu quả quảng cáo</li>
        </ul>

        <h2 className="mt-8 text-xl font-bold text-secondary">
          2. Mục đích sử dụng
        </h2>
        <ul className="list-disc space-y-1.5 pl-6">
          <li>Liên hệ tư vấn onboarding khi sản phẩm release</li>
          <li>Gửi update, ưu đãi sớm</li>
          <li>Đo lường quảng cáo (chỉ khi bạn chấp nhận cookie analytics)</li>
        </ul>

        <h2 className="mt-8 text-xl font-bold text-secondary">3. Quyền của bạn</h2>
        <p>
          Bạn có quyền yêu cầu truy cập, chỉnh sửa, xoá dữ liệu cá nhân hoặc rút
          lại sự đồng ý bất cứ lúc nào bằng cách liên hệ{" "}
          <a href={`mailto:${site.email}`} className="text-primary underline">
            {site.email}
          </a>{" "}
          hoặc Zalo {site.phoneFounder}.
        </p>

        <h2 className="mt-8 text-xl font-bold text-secondary">4. Bảo mật</h2>
        <p>
          Server đặt tại Việt Nam. Dữ liệu nhạy cảm được mã hoá AES-256-GCM. Chỉ
          nhân viên được uỷ quyền mới có quyền truy cập.
        </p>
      </div>
    </main>
  );
}

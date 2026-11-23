import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin · Yuvabe Education",
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-[#F6F4FB] font-primary text-gray-900">{children}</div>;
}

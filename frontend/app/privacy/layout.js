export const metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Lux Customs collects, uses and protects personal information submitted through our website and service enquiries.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyLayout({ children }) {
  return (
    <section className="min-h-screen bg-zinc-950">
      {children}
    </section>
  );
}

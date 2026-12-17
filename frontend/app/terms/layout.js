export const metadata = {
  title: "Terms of Service",
  description:
    "Review the terms and conditions that apply to Lux Customs services, bookings, quotations and website use in Melbourne.",
  alternates: { canonical: "/terms" },
};

export default function TermsLayout({ children }) {
  return (
    <section className="min-h-screen bg-zinc-950">
      {children}
    </section>
  );
}

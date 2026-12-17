export const metadata = {
  title: "Window Tinting & Vehicle Protection Gallery",
  description:
    "Browse Lux Customs projects in Melbourne, including professional car window tinting, paint protection film, ceramic coating and vehicle detailing.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryLayout({ children }) {
  return (
    <section className="min-h-screen bg-zinc-950">
      {children}
    </section>
  );
}

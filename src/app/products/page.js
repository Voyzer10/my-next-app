import Image from "next/image";

export const metadata = {
  title: "Products | Bonn Moon Trading",
  description: "Curated selections that embody luxury, quality, and global excellence",
};

export default function ProductsPage() {
  const products = [
    { title: "Gourmet Selections", desc: "Premium food imports from the finest global producers", img: "/window.svg" },
    { title: "Lifestyle Essentials", desc: "Curated products that enhance your daily experience", img: "/globe.svg" },
    { title: "Trading Services", desc: "Comprehensive solutions for global trade and commerce", img: "/file.svg" },
    { title: "Specialty Imports", desc: "Exclusive items sourced with meticulous standards", img: "/globe.svg" },
    { title: "Wellness & Care", desc: "Thoughtful essentials for balanced living", img: "/window.svg" },
    { title: "Corporate Solutions", desc: "B2B procurement and logistics offerings", img: "/file.svg" },
  ];

  return (
    <div className="min-h-screen w-full bg-[var(--background)]">
      {/* Header */}
      <header className="sticky top-0 z-10 w-full border-b border-[rgba(242,189,53,0.2)]/100 bg-[rgba(244,246,240,0.9)] backdrop-blur">
        <div className="mx-auto grid h-16 w-full max-w-[1280px] grid-cols-[1fr_auto_1fr] items-center px-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-[var(--brand-gold)]" />
            <a href="/" className="font-serif text-xl font-bold text-[var(--foreground)]">Bonn Moon Trading</a>
          </div>
          <nav className="hidden items-center justify-center gap-6 text-[14px] text-[#374151] md:flex">
            <a href="/" className="hover:text-black">Home</a>
            <a href="/about" className="hover:text-black">About</a>
            <a href="/products" className="text-black">Products</a>
            <a href="/#vision" className="hover:text-black">Vision</a>
            <a href="/#contact" className="hover:text-black">Contact</a>
          </nav>
          <div className="flex items-center justify-end">
            <a href="/#cta" className="relative inline-flex h-8 items-center justify-center rounded-full bg-[var(--brand-gold)] px-4 text-[12px] font-medium text-white shadow-[0_8px_14px_rgba(0,0,0,0.12)]">
              <span className="absolute inset-0 -left-0 translate-x-[-100%] bg-[linear-gradient(90deg,rgba(0,0,0,0)_0%,rgba(255,255,255,0.3)_50%,rgba(0,0,0,0)_100%)]" />
              Get Started
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="bg-landing">
          <div className="mx-auto max-w-[1280px] px-6 py-20 text-center md:py-28">
            <div className="relative mx-auto mb-6 h-16 w-16 rounded-full bg-[var(--brand-gold)] shadow-[0_25px_50px_rgba(0,0,0,0.15)]" />
            <h1 className="font-serif text-[44px] leading-[1] text-[var(--foreground)] md:text-[72px]">Our Premium Offerings</h1>
            <p className="mx-auto mt-4 max-w-[768px] text-[18px] leading-[1.7] text-[var(--muted-700)]">
              Curated selections that embody luxury, quality, and global excellence.
            </p>
          </div>
        </section>

        {/* Product Grid */}
        <section className="mx-auto max-w-[1440px] px-6 py-16 md:py-24">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {products.map((p) => (
              <div key={p.title} className="rounded-2xl bg-white p-4 shadow-[0_10px_15px_rgba(0,0,0,0.1),_0_4px_6px_rgba(0,0,0,0.1)]">
                <div className="rounded-xl bg-[linear-gradient(135deg,rgba(242,189,53,0.2)_0%,rgba(242,189,53,0.1)_100%)] p-0.5">
                  <div className="overflow-hidden rounded-[12px]">
                    <div className="relative h-[192px] w-full">
                      <Image src={p.img} alt={p.title} fill className="object-cover" />
                    </div>
                  </div>
                </div>
                <h3 className="mt-4 font-serif text-[22px] font-bold text-[var(--foreground)]">{p.title}</h3>
                <p className="mt-2 text-[15px] text-[var(--muted-600)]">{p.desc}</p>
                <a href="/#contact" className="relative mt-4 inline-flex h-11 w-full items-center justify-center rounded-full bg-[var(--brand-gold)] text-[15px] font-semibold text-white">
                  <span className="absolute inset-0 left-0 translate-x-[-100%] bg-[linear-gradient(90deg,rgba(0,0,0,0)_0%,rgba(255,255,255,0.3)_50%,rgba(0,0,0,0)_100%)]" />
                  Learn More
                </a>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#111827] py-12 text-white">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-6 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-[var(--brand-gold)]" />
              <div className="font-serif text-2xl font-bold">Bonn Moon Trading</div>
            </div>
            <p className="mt-4 max-w-[448px] text-[16px] text-[#9ca3af]">
              Illuminating the path of global commerce with transparency, excellence, and meaningful partnerships.
            </p>
          </div>
          <div>
            <div className="text-[16px] font-semibold">Quick Links</div>
            <ul className="mt-3 space-y-2 text-[#9ca3af]">
              <li><a href="/about">About Us</a></li>
              <li><a href="/products">Our Products</a></li>
              <li><a href="/#vision">Services</a></li>
              <li><a href="/#contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <div className="text-[16px] font-semibold">Contact Info</div>
            <ul className="mt-3 space-y-2 text-[#9ca3af]">
              <li>info@bonnmoontrading.com</li>
              <li>+1 (555) 123-4567</li>
              <li>Global Headquarters</li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-[1280px] px-6 text-center text-[12px] text-[#9ca3af]">
          © 2024 Bonn Moon Trading. All rights reserved. | Good Moon. Good Trade.
        </div>
      </footer>
    </div>
  );
}



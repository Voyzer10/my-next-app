import Image from "next/image";

export const metadata = {
  title: "About | Bonn Moon Trading",
  description: "Our story, purpose, and values at Bonn Moon Trading",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen w-full bg-[var(--background)]">
      {/* Header (simple reuse) */}
      <header className="sticky top-0 z-10 w-full border-b border-[rgba(242,189,53,0.2)]/100 bg-[rgba(244,246,240,0.9)] backdrop-blur">
        <div className="mx-auto grid h-16 w-full max-w-[1280px] grid-cols-[1fr_auto_1fr] items-center px-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-[var(--brand-gold)]" />
            <a href="/" className="font-serif text-xl font-bold text-[var(--foreground)]">Bonn Moon Trading</a>
          </div>
          <nav className="hidden items-center justify-center gap-6 text-[14px] text-[#374151] md:flex">
            <a href="/" className="hover:text-black">Home</a>
            <a href="/about" className="text-black">About</a>
            <a href="/#products" className="hover:text-black">Products</a>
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
            <h1 className="font-serif text-[44px] leading-[1] text-[var(--foreground)] md:text-[72px]">About Us</h1>
            <p className="mx-auto mt-4 max-w-[768px] text-[18px] leading-[1.7] text-[var(--muted-700)]">
              Where elegance meets excellence in global trading. Learn about our story, our mission, and the values that guide us.
            </p>
          </div>
        </section>

        {/* Our Story */}
        <section className="mx-auto max-w-[1280px] px-6 py-16 md:py-24">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="font-serif text-[36px] font-bold text-[var(--foreground)] md:text-[48px]">Our Story</h2>
              <div className="mt-4 space-y-4 text-[16px] leading-[1.7] text-[var(--muted-600)]">
                <p>
                  "Bonn" means good in French—symbolizing our commitment to excellence and quality in everything we do.
                </p>
                <p>
                  The Moon in Vedic culture represents blessings and prosperity, guiding our path toward meaningful partnerships and sustainable growth.
                </p>
                <p>
                  We blend tradition and innovation to deliver transparent, simple, and exceptional trading experiences for partners across the globe.
                </p>
              </div>
            </div>
            <div className="relative h-[320px] w-full overflow-hidden rounded-2xl bg-[linear-gradient(135deg,rgba(242,189,53,0.2)_0%,rgba(242,189,53,0.1)_100%)]">
              <div className="absolute left-8 top-8 h-24 w-24 rounded-full bg-[var(--brand-gold)]" />
              <div className="absolute bottom-10 right-10 h-40 w-40 rounded-full bg-[rgba(31,41,55,0.06)]" />
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="bg-[linear-gradient(135deg,#111827_0%,#1f2937_100%)] py-20 text-white">
          <div className="mx-auto max-w-[1280px] px-6 text-center">
            <h2 className="font-serif text-[40px] font-bold md:text-[48px]">Our Values</h2>
            <p className="mx-auto mt-3 max-w-[896px] text-[18px] leading-[1.7] text-[#d1d5db]">
              Principles that illuminate every partnership we build.
            </p>
            <div className="mx-auto mt-10 grid max-w-[896px] grid-cols-1 gap-6 md:grid-cols-3">
              {[
                { title: "Transparency", desc: "Clear, honest communication in every transaction" },
                { title: "Simplicity", desc: "Streamlined processes for seamless experiences" },
                { title: "Innovation", desc: "Forward-thinking solutions for tomorrow's challenges" },
              ].map((item) => (
                <div key={item.title} className="rounded-xl p-4">
                  <div className="mx-auto h-16 w-16 rounded-full bg-[var(--brand-gold)]" />
                  <div className="mt-3 text-[20px] font-semibold">{item.title}</div>
                  <div className="mt-2 text-[16px] text-[#9ca3af]">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-[1440px] px-6 py-20 md:py-24">
          <div className="mx-auto max-w-[768px] text-center">
            <h3 className="font-serif text-[36px] font-bold text-[var(--foreground)] md:text-[48px]">Partner With Us</h3>
            <p className="mt-2 text-[18px] text-[var(--muted-600)]">
              Let’s create meaningful partnerships that transcend boundaries and illuminate possibilities.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-4 md:flex-row">
              <a className="relative inline-flex h-14 items-center justify-center rounded-full bg-[var(--brand-gold)] px-8 text-[16px] font-semibold text-white shadow-[0_20px_40px_rgba(0,0,0,0.2)]" href="/#contact">
                <span className="absolute inset-0 left-0 translate-x-[-100%] bg-[linear-gradient(90deg,rgba(0,0,0,0)_0%,rgba(255,255,255,0.3)_50%,rgba(0,0,0,0)_100%)]" />
                Start Partnership
              </a>
              <a className="inline-flex h-14 items-center justify-center rounded-full border-2 border-[var(--brand-gold)] px-8 text-[16px] font-semibold text-[var(--foreground)]" href="/#contact">
                Schedule Consultation
              </a>
            </div>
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
              <li><a href="/#products">Our Products</a></li>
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



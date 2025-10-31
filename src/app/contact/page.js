export const metadata = {
  title: "Contact | Bonn Moon Trading",
  description: "Get in touch with Bonn Moon Trading",
};

export default function ContactPage() {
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
            <a href="/products" className="hover:text-black">Products</a>
            <a href="/#vision" className="hover:text-black">Vision</a>
            <a href="/contact" className="text-black">Contact</a>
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
            <h1 className="font-serif text-[44px] leading-[1] text-[var(--foreground)] md:text-[72px]">Contact Us</h1>
            <p className="mx-auto mt-4 max-w-[768px] text-[18px] leading-[1.7] text-[var(--muted-700)]">
              We’d love to hear from you. Send us a message and we’ll respond promptly.
            </p>
          </div>
        </section>

        {/* Contact Form */}
        <section className="mx-auto max-w-[960px] px-6 py-16 md:py-24">
          <form className="rounded-2xl bg-white p-6 shadow-[0_10px_15px_rgba(0,0,0,0.1),_0_4px_6px_rgba(0,0,0,0.1)]">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-[14px] text-[var(--muted-600)]">First Name</label>
                <input className="h-11 w-full rounded-lg border border-[#e5e7eb] bg-white px-3 text-[14px] outline-none ring-0 focus:border-[var(--brand-gold)]" placeholder="Jane" />
              </div>
              <div>
                <label className="mb-2 block text-[14px] text-[var(--muted-600)]">Last Name</label>
                <input className="h-11 w-full rounded-lg border border-[#e5e7eb] bg-white px-3 text-[14px] outline-none ring-0 focus:border-[var(--brand-gold)]" placeholder="Doe" />
              </div>
              <div className="md:col-span-2">
                <label className="mb-2 block text-[14px] text-[var(--muted-600)]">Email</label>
                <input type="email" className="h-11 w-full rounded-lg border border-[#e5e7eb] bg-white px-3 text-[14px] outline-none ring-0 focus:border-[var(--brand-gold)]" placeholder="you@example.com" />
              </div>
              <div className="md:col-span-2">
                <label className="mb-2 block text-[14px] text-[var(--muted-600)]">Message</label>
                <textarea rows={6} className="w-full rounded-lg border border-[#e5e7eb] bg-white p-3 text-[14px] outline-none ring-0 focus:border-[var(--brand-gold)]" placeholder="Tell us how we can help" />
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between">
              <div className="text-[14px] text-[var(--muted-600)]">Or email us at info@bonnmoontrading.com</div>
              <button type="submit" className="relative inline-flex h-11 items-center justify-center rounded-full bg-[var(--brand-gold)] px-6 text-[15px] font-semibold text-white">
                <span className="absolute inset-0 left-0 translate-x-[-100%] bg-[linear-gradient(90deg,rgba(0,0,0,0)_0%,rgba(255,255,255,0.3)_50%,rgba(0,0,0,0)_100%)]" />
                Send Message
              </button>
            </div>
          </form>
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
              <li><a href="/contact">Contact</a></li>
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



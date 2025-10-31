import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-[var(--background)]">
      {/* Header */}
      <header className="sticky top-0 z-10 w-full border-b border-[rgba(242,189,53,0.2)]/100 bg-[rgba(244,246,240,0.9)] backdrop-blur">
        <div className="mx-auto grid h-16 w-full max-w-[1280px] grid-cols-[1fr_auto_1fr] items-center px-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-[var(--brand-gold)]" />
            <div className="font-serif text-xl font-bold text-[var(--foreground)]">Bonn Moon Trading</div>
          </div>
          <nav className="hidden items-center justify-center gap-6 text-[14px] text-[#374151] md:flex">
            <a href="#" className="hover:text-black">Home</a>
            <a href="#about" className="hover:text-black">About</a>
            <a href="#products" className="hover:text-black">Products</a>
            <a href="#vision" className="hover:text-black">Vision</a>
            <a href="#contact" className="hover:text-black">Contact</a>
          </nav>
          <div className="flex items-center justify-end">
            <a href="#cta" className="relative inline-flex h-8 items-center justify-center rounded-full bg-[var(--brand-gold)] px-4 text-[12px] font-medium text-white shadow-[0_8px_14px_rgba(0,0,0,0.12)]">
              <span className="absolute inset-0 -left-0 translate-x-[-100%] bg-[linear-gradient(90deg,rgba(0,0,0,0)_0%,rgba(255,255,255,0.3)_50%,rgba(0,0,0,0)_100%)]" />
              Get Started
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative mx-auto grid max-w-[1440px] grid-cols-1 bg-landing px-6 py-16 md:h-[900px] md:grid-cols-2 md:py-24">
          <div className="col-span-1 flex flex-col items-center text-center md:col-span-2">
            <div className="relative mb-6 mt-4 h-16 w-16 rounded-full bg-[var(--brand-gold)] shadow-[0_25px_50px_rgba(0,0,0,0.15)]">
              <svg viewBox="0 0 24 24" className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 text-white" fill="currentColor" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 1 0 9.79 9.79Z" />
              </svg>
            </div>
            <h1 className="mx-auto max-w-[848px] font-serif text-[48px] leading-[1] text-[var(--foreground)] md:text-[96px]">Bonn Moon Trading</h1>
            <p className="mt-4 max-w-[848px] text-[30px] font-light leading-[1.2] text-[var(--muted-600)]">Good Moon. Good Trade.</p>
            <p className="mx-auto mt-6 max-w-[672px] text-[18px] leading-[1.67] text-[var(--muted-700)]">
              Where elegance meets excellence in global trading. Experience the perfect blend of tradition and innovation.
            </p>
            <a href="#vision" className="relative mt-8 inline-flex h-[44px] w-[200px] items-center justify-center rounded-full bg-[var(--brand-gold)] text-[14px] font-medium text-white shadow-[0_20px_40px_rgba(0,0,0,0.2)]">
              <span className="absolute inset-0 left-0 translate-x-[-100%] bg-[linear-gradient(90deg,rgba(0,0,0,0)_0%,rgba(255,255,255,0.3)_50%,rgba(0,0,0,0)_100%)]" />
              Explore Our Vision
            </a>
            <div className="mt-10 h-4 w-4 text-[var(--muted-700)]">
              <svg viewBox="0 0 24 24" className="mx-auto h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </div>
          </div>
        </section>

        {/* Offerings */}
        <section id="products" className="mx-auto max-w-[1440px] px-6 py-24">
          <div className="mx-auto max-w-[1280px]">
            <div className="mx-auto max-w-[1232px] text-center">
              <h2 className="font-serif text-[48px] font-bold text-[var(--foreground)]">Our Premium Offerings</h2>
              <p className="mx-auto mt-2 max-w-[768px] text-[20px] text-[var(--muted-600)]">
                Curated selections that embody luxury, quality, and global excellence
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {[{
                title: "Gourmet Selections",
                desc: "Premium food imports sourced from the finest global producers",
                img: "/window.svg"
              }, {
                title: "Lifestyle Essentials",
                desc: "Carefully curated products that enhance your daily experience",
                img: "/globe.svg"
              }, {
                title: "Trading Services",
                desc: "Comprehensive solutions for global trade and commerce",
                img: "/file.svg"
              }].map((card) => (
                <div key={card.title} className="rounded-2xl bg-white p-4 shadow-[0_10px_15px_rgba(0,0,0,0.1),_0_4px_6px_rgba(0,0,0,0.1)]">
                  <div className="rounded-xl bg-[linear-gradient(135deg,rgba(242,189,53,0.2)_0%,rgba(242,189,53,0.1)_100%)] p-0.5">
                    <div className="overflow-hidden rounded-[12px]">
                      <div className="relative h-[192px] w-full">
                        <Image src={card.img} alt={card.title} fill className="object-cover" />
                      </div>
                    </div>
                  </div>
                  <h3 className="mt-4 font-serif text-[24px] font-bold text-[var(--foreground)]">{card.title}</h3>
                  <p className="mt-2 text-[16px] text-[var(--muted-600)]">{card.desc}</p>
                  <a href="#contact" className="relative mt-4 inline-flex h-12 w-full items-center justify-center rounded-full bg-[var(--brand-gold)] text-[16px] font-semibold text-white">
                    <span className="absolute inset-0 left-0 translate-x-[-100%] bg-[linear-gradient(90deg,rgba(0,0,0,0)_0%,rgba(255,255,255,0.3)_50%,rgba(0,0,0,0)_100%)]" />
                    Learn More
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Vision */}
        <section id="vision" className="bg-[linear-gradient(135deg,#111827_0%,#1f2937_100%)] py-24 text-white">
          <div className="mx-auto max-w-[1280px] px-6 text-center">
            <h2 className="font-serif text-[60px] font-bold">Our Vision</h2>
            <p className="mx-auto mt-4 max-w-[896px] text-[24px] leading-[1.625] text-[#d1d5db]">
              To illuminate the path of global commerce with transparency, simplicity, and unwavering commitment to excellence.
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
        <section id="cta" className="mx-auto max-w-[1440px] px-6 py-24">
          <div className="mx-auto max-w-[768px] text-center">
            <h3 className="font-serif text-[48px] font-bold text-[var(--foreground)]">Ready to Begin Your Journey?</h3>
            <p className="mt-2 text-[20px] text-[var(--muted-600)]">
              Join us in creating meaningful partnerships that transcend boundaries and illuminate possibilities.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-4 md:flex-row">
              <a className="relative inline-flex h-16 items-center justify-center rounded-full bg-[var(--brand-gold)] px-8 text-[18px] font-semibold text-white shadow-[0_25px_50px_rgba(0,0,0,0.25)]" href="#contact">
                <span className="absolute inset-0 left-0 translate-x-[-100%] bg-[linear-gradient(90deg,rgba(0,0,0,0)_0%,rgba(255,255,255,0.3)_50%,rgba(0,0,0,0)_100%)]" />
                Start Partnership
              </a>
              <a className="inline-flex h-16 items-center justify-center rounded-full border-2 border-[var(--brand-gold)] px-8 text-[18px] font-semibold text-[var(--foreground)]" href="#contact">
                Schedule Consultation
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="contact" className="bg-[#111827] py-12 text-white">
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
              <li><a href="#about">About Us</a></li>
              <li><a href="#products">Our Products</a></li>
              <li><a href="#vision">Services</a></li>
              <li><a href="#contact">Contact</a></li>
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

// src/components/Footer.jsx
import React from 'react'
import { useTranslation } from 'react-i18next'

const Icon = {
  chevron: (
    <svg width="14" height="14" viewBox="0 0 24 24" className="fill-current opacity-80 transition-transform">
      <path d="M9.29 6.71 13.58 11 9.29 15.29 10.71 16.71 16.41 11 10.71 5.29z" />
    </svg>
  ),
  phone: (
    <svg width="16" height="16" viewBox="0 0 24 24" className="fill-current">
      <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.36 11.36 0 003.55.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h2.5a1 1 0 011 1 11.36 11.36 0 00.57 3.55 1 1 0 01-.24 1.01z" />
    </svg>
  ),
  mail: (
    <svg width="16" height="16" viewBox="0 0 24 24" className="fill-current">
      <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5z" />
    </svg>
  ),
  globe: (
    <svg width="16" height="16" viewBox="0 0 24 24" className="fill-current">
      <path d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm7.93 9h-3.37A16.26 16.26 0 0016 6.26 8 8 0 0119.93 11zM8 6.26A16.26 16.26 0 007.44 11H4.07A8 8 0 018 6.26zM4.07 13h3.37A16.26 16.26 0 008 17.74 8 8 0 014.07 13zM12 20a15.87 15.87 0 01-2.16-5h4.32A15.87 15.87 0 0112 20zm2.56-7h-5.12A17.62 17.62 0 019 7h6a17.62 17.62 0 01-.44 6zM16 17.74A16.26 16.26 0 0016.56 13h3.37A8 8 0 0116 17.74z" />
    </svg>
  ),
  pin: (
    <svg width="16" height="16" viewBox="0 0 24 24" className="fill-current">
      <path d="M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1114.5 9 2.5 2.5 0 0112 11.5z" />
    </svg>
  ),
  dot: <span className="mx-3 inline-block h-1.5 w-1.5 rounded-full bg-white/60" />,
  facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="w-5 h-5">
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.988h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  ),
  twitter: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="w-5 h-5">
      <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="w-5 h-5">
      <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM0 8h5v16H0V8zm7.5 0h4.8v2.2h.07C13.1 8.7 14.76 8 16.6 8c4.52 0 5.35 2.98 5.35 6.86V24h-5v-7.1c0-1.7-.03-3.88-2.37-3.88-2.38 0-2.75 1.86-2.75 3.76V24h-5V8z" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="w-5 h-5">
      <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-1.3-3-3-3h10zm-5 3.5A5.5 5.5 0 1017.5 13 5.5 5.5 0 0012 7.5zm0 9A3.5 3.5 0 1115.5 13 3.5 3.5 0 0112 16.5zM18 6.4a1.1 1.1 0 11-1.1-1.1A1.1 1.1 0 0118 6.4z" />
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="w-5 h-5">
      <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.6 3.5 12 3.5 12 3.5s-7.6 0-9.4.6A3 3 0 00.5 6.2 31.2 31.2 0 000 12a31.2 31.2 0 00.5 5.8 3 3 0 002.1 2.1C4.4 20.5 12 20.5 12 20.5s7.6 0 9.4-.6a3 3 0 002.1-2.1A31.2 31.2 0 0024 12a31.2 31.2 0 00-.5-5.8zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
    </svg>
  ),
  whatsapp: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="w-5 h-5">
      <path d="M20.52 3.48A11.88 11.88 0 0012 0a12 12 0 00-10.2 18.27L0 24l5.9-1.55A11.98 11.98 0 0012 24a12 12 0 008.49-20.52zM12 21.4a9.37 9.37 0 01-4.77-1.3l-.34-.2-3.5.92.94-3.41-.21-.35A9.4 9.4 0 1121.4 12 9.39 9.39 0 0112 21.4zm5.4-7.1c-.3-.15-1.76-.86-2.03-.95s-.47-.15-.66.15-.76.95-.94 1.15-.35.23-.65.08a7.65 7.65 0 01-2.25-1.39 8.2 8.2 0 01-1.51-1.87c-.16-.27 0-.42.12-.57l.35-.41c.12-.15.15-.27.23-.45a.53.53 0 000-.5c-.08-.15-.66-1.62-.91-2.2s-.48-.5-.66-.5a1.34 1.34 0 00-.5.08 1.1 1.1 0 00-.72.57 3 3 0 00-.45 1.5 5.21 5.21 0 001.12 2.77 11.9 11.9 0 004.58 4.2 15.87 15.87 0 001.61.6 3.87 3.87 0 001.8.11 2.9 2.9 0 001.9-1.35 2.32 2.32 0 00.16-1.35c-.06-.08-.27-.15-.57-.3z" />
    </svg>
  ),
}

export default function Footer() {
  const { t, i18n } = useTranslation()
  const isAr = i18n.language === 'ar'

  return (
    <footer className="relative overflow-hidden" dir={isAr ? 'rtl' : 'ltr'} lang={i18n.language}>
      {/* gradient background (dark → warm) */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#2f3640] via-[#3f464d] to-[#b08d5c]" aria-hidden />

      <div className="relative mx-auto max-w-[1220px] px-6 pt-16 pb-10 text-white/90 md:pt-20">
        {/* top grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 md:gap-12">
          {/* Brand + blurb */}
          <div>
            <div className="flex items-center gap-3">
              <img
                src="https://lawyer-pi-three.vercel.app/logo.png"
                className="h-10 w-10 rounded-md"
                alt="Al Khaldi"
              />
              <div>
                <div className="text-[15px] font-bold">الخـــالدي</div>
                <div className="text-xs tracking-wide opacity-80">LAW FIRM</div>
              </div>
            </div>

            <p className="mt-5 max-w-xs text-sm leading-6 opacity-90">
              {t(
                'footer.blurb',
                'Al-Khaldi delivers strategic legal excellence across the GCC region, providing comprehensive solutions for government, corporate, and individual clients with unmatched expertise and dedication.'
              )}
            </p>

            <div className="mt-5 inline-flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-4 py-3 shadow-sm">
              <span className="inline-grid h-8 w-8 place-items-center rounded-lg bg-[#EDE8D2] text-[#8D8452] text-sm">🎖️</span>
              <div>
                <div className="text-sm font-semibold">{t('footer.yearsTitle', '25+ Years of Legal')}</div>
                <div className=" -mt-0.5 text-xs opacity-80">{t('footer.excellence', 'Excellence')}</div>
              </div>
            </div>
          </div>

          {/* Quick Links (hover text color #928D73) */}
          <div>
            <h4 className="mb-3 text-[15px] font-semibold">{t('footer.quickLinks', 'Quick Links')}</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: t('nav.home', 'Home'), href: '/' },
                { label: t('nav.about', 'About Us'), href: '/about' },
                { label: t('nav.services', 'Services'), href: '/services' },
                { label: t('nav.whyUs', 'Why Choose Us'), href: '/why-us' },
                { label: t('nav.blog', 'Blog'), href: '/blog' },
                { label: t('nav.contact', 'Contact'), href: '/contact' },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-2 transition-colors hover:text-[#928D73]"
                    title={item.label}
                  >
                    <span
                      className={`opacity-70 transition-transform group-hover:opacity-100 ${isAr ? '-rotate-180 -translate-x-1' : 'group-hover:translate-x-1'}`}
                    >
                      {Icon.chevron}
                    </span>
                    <span className="underline-offset-4">{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Services (hover text color #928D73) */}
          <div>
            <h4 className="mb-3 text-[15px] font-semibold">{t('footer.legalServices', 'Legal Services')}</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: t('footer.corporateLaw', 'Corporate Law'), icon: '🏢' },
                { label: t('footer.govRelations', 'Government Relations'), icon: '🏛️' },
                { label: t('footer.individualServices', 'Individual Services'), icon: '👤' },
                { label: t('footer.legalSupport', 'Legal Support'), icon: '⚖️' },
              ].map((s) => (
                <li key={s.label} className="flex items-center gap-2 text-white/90 transition-colors hover:text-[#928D73]">
                  <span className="inline-grid h-6 w-6 place-items-center rounded-md bg-white/10">{s.icon}</span>
                  <span className="underline-offset-4 ">{s.label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact (hover text color #928D73 on links) */}
          <div>
            <h4 className="mb-3 text-[15px] font-semibold">{t('contactForm.sectionTitle', 'Contact Us')}</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3 opacity-90">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/10">{Icon.phone}</span>
                <a href="tel:+97466164000" className=" hover:text-[#928D73]">+974 6616 4000</a>
              </li>
              <li className="flex items-center gap-3 opacity-90">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/10">{Icon.phone}</span>
                <a href="tel:+97440098889" className=" hover:text-[#928D73]">+974 4009 8889</a>
              </li>
              <li className="flex items-center gap-3 opacity-90">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/10">{Icon.mail}</span>
                <a href="mailto:info@alkhaldi.com" className=" hover:text-[#928D73]">info@alkhaldi.com</a>
              </li>
              <li className="flex items-center gap-3 opacity-90">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/10">{Icon.globe}</span>
                <a href="#" className=" hover:text-[#928D73]">www.alkhaldi.com</a> {Icon.dot}
                <span className="sr-only">•</span>
              </li>
              <li className="flex items-start gap-3 opacity-90">
                <span className="mt-0.5 grid h-8 w-8 place-items-center rounded-lg bg-white/10">{Icon.pin}</span>
                <div className="leading-5">
                  {t('footer.addressLine1', 'Street 150, Al Rayyan,')}
                  <br /> {t('footer.addressLine2', 'Building No. 143, Area 22,')}
                  <br /> {t('footer.addressLine3', 'Fereej Bin Mahmoud, 3rd Floor')}
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Social + Divider (left as-is) */}
        <div className="mt-10">
          <div className="font-semibold text-white/90">{t('footer.followUs', 'Follow Us :')}</div>
          <div className="mt-3 flex items-center gap-3">
            {[
              { label: 'Facebook', icon: Icon.facebook, href: '#', hover: 'hover:bg-[#1877F2] hover:border-[#1877F2]' },
              { label: 'Instagram', icon: Icon.instagram, href: '#', hover: 'hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF] hover:border-transparent' },
              { label: 'LinkedIn', icon: Icon.linkedin, href: '#', hover: 'hover:bg-[#0A66C2] hover:border-[#0A66C2]' },
              { label: 'Twitter', icon: Icon.twitter, href: '#', hover: 'hover:bg-[#1DA1F2] hover:border-[#1DA1F2]' },
              { label: 'YouTube', icon: Icon.youtube, href: '#', hover: 'hover:bg-[#FF0000] hover:border-[#FF0000]' },
              { label: 'WhatsApp', icon: Icon.whatsapp, href: '#', hover: 'hover:bg-[#25D366] hover:border-[#25D366]' },
            ].map((s) => (
              <a
                key={s.label}
                aria-label={s.label}
                href={s.href}
                className={`grid h-10 w-10 place-items-center rounded-md border border-white/15 bg-white/5 text-white transition-all hover:scale-105 ${s.hover}`}
                title={s.label}
              >
                {s.icon}
                <span className="sr-only">{s.label}</span>
              </a>
            ))}
          </div>

          <div className="mt-6 h-px w-full bg-white/15" />
        </div>

        {/* Newsletter */}
        <div className="mt-6">
          <div className="rounded-2xl border border-white/15 bg-white/5 px-5 py-6 shadow-[0_20px_80px_-30px_rgba(0,0,0,0.35)] md:px-7">
            <div className="grid items-center grid-cols-1 gap-6 lg:grid-cols-[1.1fr_1fr]">
              <div>
                <div className="text-lg font-semibold">
                  {t('footer.newsletterTitle', 'Stay Updated with Legal Insights')}
                </div>
                <p className="mt-1 text-sm opacity-90">
                  {t('footer.newsletterDesc', 'Subscribe to our newsletter for the latest legal updates, insights, and news from Al-Khaldi Law Firm.')}
                </p>
              </div>

              <form onSubmit={(e) => e.preventDefault()} className="flex overflow-hidden rounded-lg border border-white/15 bg-white/10">
                <input
                  type="email"
                  required
                  placeholder={t('footer.emailPlaceholder', 'Enter your email address')}
                  className="w-full bg-transparent px-4 py-3 text-white placeholder-white/70 outline-none"
                />
                <button
                  type="submit"
                  className="bg-gradient-to-r from-[#C6BC8A] to-[#A99155] px-5 py-3 font-semibold text-white hover:opacity-95"
                >
                  {t('footer.subscribe', 'Subscribe')}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-10">
          <div className="text-sm text-white/80">
            © {new Date().getFullYear()} <span className="font-medium">الخالدي</span> {t('footer.firm', 'Al-Khaldi Law Firm')}. {t('footer.rights', 'All rights reserved.')}
          </div>

          <div className="flex-1" />

          {/* quick stats */}
          <div className="flex flex-wrap items-center gap-8 text-[12px] text-white/80">
            <div className="text-center">
              <div className="font-semibold text-white">500+</div>
              <div className="opacity-80">{t('footer.casesWon', 'Cases Won')}</div>
            </div>
            <div className="text-center">
              <div className="font-semibold text-white">1000+</div>
              <div className="opacity-80">{t('footer.clients', 'Clients')}</div>
            </div>
            <div className="text-center">
              <div className="font-semibold text-white">6</div>
              <div className="opacity-80">{t('footer.countries', 'Countries')}</div>
            </div>
          </div>

          <div className="flex-1" />

          {/* policy links (hover text color #928D73) */}
          <div className="flex items-center gap-5 text-sm">
            <a href="/privacy" className="underline-offset-4  hover:text-[#928D73]">
              {t('footer.privacy', 'Privacy Policy')}
            </a>
            <span className="opacity-60">|</span>
            <a href="/terms" className="underline-offset-4  hover:text-[#928D73]">
              {t('footer.terms', 'Terms of Service')}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

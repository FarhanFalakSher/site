import React, { useEffect, useRef, useState } from 'react'
import Flickity from 'flickity'
import 'flickity/css/flickity.css'

/* ------- DATA ------- */
const DATA = [
  {
    id: 1,
    name: 'Khalid Al-Mansouri',
    role: 'Private Individual',
    caseType: 'Family Legal Matters',
    segment: 'Individual Services',
    rating: 5,
    avatar:
      'https://randomuser.me/api/portraits/men/65.jpg',
    quote:
      '“The team handled my family law case with complete confidentiality and professionalism. Their expertise in civil and criminal law gave me confidence throughout the entire process.”',
  },
  {
    id: 2,
    name: 'Ahmed',
    role: 'CEO',
    caseType: 'Corporate',
    segment: 'Corporate Services',
    rating: 4,
    avatar:
      'https://randomuser.me/api/portraits/men/44.jpg',
    quote:
      '“Sharp advice and fast execution on our company restructuring. Highly recommended for business matters.”',
  },
  {
    id: 3,
    name: 'Dr.',
    role: 'Legal',
    caseType: 'Contracts',
    segment: 'Government / Semi-Govt',
    rating: 4,
    avatar:
      'https://randomuser.me/api/portraits/women/46.jpg',
    quote:
      '“Practical guidance with a thorough command of regulation. The team is reliable and very responsive.”',
  },
  {
    id: 4,
    name: 'Noura',
    role: 'Risk',
    caseType: 'Qatar National Bank',
    segment: 'Legal Support Services',
    rating: 5,
    avatar:
      'https://randomuser.me/api/portraits/women/32.jpg',
    quote:
      "“Al Khaldi's banking legal services and AML compliance consultations have been invaluable. Their risk management expertise ensures we meet all international standards.”",
  },
]

/* stars for the big card (5 stars) */
const Stars = ({ v = 5 }) => (
  <div className="flex gap-1">
    {Array.from({ length: 5 }).map((_, i) => (
      <svg key={i} viewBox="0 0 24 24" width="18" height="18" className={i < v ? 'fill-[#C9B070]' : 'fill-gray-300'}>
        <path d="M12 .6 15.7 8l8.3 1.2-6 5.7 1.4 8.2L12 18.9 4.6 23l1.4-8.2-6-5.7L8.3 8z" />
      </svg>
    ))}
  </div>
)

/* tiny 3-star row for the thumbs (matches screenshot) */
const StarsMini = ({ v = 3, outOf = 3 }) => (
  <div className="mt-2 flex items-center justify-center gap-1.5">
    {Array.from({ length: outOf }).map((_, i) => (
      <svg key={i} viewBox="0 0 24 24" width="14" height="14" className={i < v ? 'fill-[#C9B070]' : 'fill-[#D7DBDF]'}>
        <path d="M12 .6 15.7 8l8.3 1.2-6 5.7 1.4 8.2L12 18.9 4.6 23l1.4-8.2-6-5.7L8.3 8z" />
      </svg>
    ))}
  </div>
)

/* ============================== COMPONENT ============================== */
export default function ClientTestimonialsFlickity() {
  const mainRef = useRef(null)
  const navRef = useRef(null)
  const mainFlk = useRef(null)
  const navFlk = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const rtl = typeof document !== 'undefined' && document?.documentElement?.dir === 'rtl'

    // MAIN — each cell = full viewport width (no side peek)
    mainFlk.current = new Flickity(mainRef.current, {
      cellAlign: 'left',
      contain: true,
      prevNextButtons: false,
      pageDots: false,
      wrapAround: false,
      draggable: DATA.length > 1,
      autoPlay: 4500,
      pauseAutoPlayOnHover: true,
      selectedAttraction: 0.02,
      friction: 0.28,
      imagesLoaded: true,
      rightToLeft: rtl,
      percentPosition: true,
      setGallerySize: true,
    })
    mainFlk.current.on('ready', () => setReady(true))

    // THUMBS — 4 across on lg, asNavFor main
    navFlk.current = new Flickity(navRef.current, {
      asNavFor: mainRef.current,
      contain: true,
      pageDots: true,
      prevNextButtons: false,
      cellAlign: 'center',
      wrapAround: true,
      draggable: true,
      imagesLoaded: true,
      rightToLeft: rtl,
      groupCells: true,
    })

    const onResize = () => {
      mainFlk.current?.resize()
      navFlk.current?.resize()
    }
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      navFlk.current?.destroy()
      mainFlk.current?.destroy()
    }
  }, [])

  const prev = () => mainFlk.current?.previous()
  const next = () => mainFlk.current?.next()

  // role label on thumbs like screenshot (shorten a couple)
  const shortRole = (r) =>
    r === 'Private Individual' ? 'Private' : r === 'Risk Manager' ? 'Risk' : r

  return (
    <section className="py-14 md:py-18 bg-gradient-to-b from-white to-[#FAF7F0]">
      <style>{`
        /* MAIN: lock to viewport */
        .main-carousel .flickity-viewport { overflow: hidden; }
        .main-carousel .carousel-cell { width:100% !important; margin:0 !important; }

        /* THUMBS: exactly 4 across on lg, with nice card look */
        .thumbs-carousel .carousel-cell {
          width: 25%;
          padding: 0 12px;
          box-sizing: border-box;
        }
        @media (max-width: 1023.98px) { .thumbs-carousel .carousel-cell { width: 33.3333%; } }
        @media (max-width: 767.98px)  { .thumbs-carousel .carousel-cell { width: 50%; } }
        @media (max-width: 479.98px)  { .thumbs-carousel .carousel-cell { width: 80%; } }

        .thumb-card {
          border-radius: 16px;
          background: #fff;
          border: 1px solid rgba(0,0,0,.06);
          box-shadow: 0 18px 34px -24px rgba(0,0,0,.35);
          padding: 18px 18px 16px;
          transition: box-shadow .2s ease, transform .2s ease, border-color .2s ease;
        }
        .thumb-card .avatar {
          height: 44px; width: 44px; border-radius: 9999px;
          object-fit: cover; display: block; margin: 0 auto;
          box-shadow: 0 0 0 3px #fff;
        }
        /* SELECTED: gold outline + subtle lift (matches screenshot) */
        .thumbs-carousel .is-selected .thumb-card {
          border-color: #C9B070;
          box-shadow: 0 22px 38px -22px rgba(0,0,0,.35), 0 0 0 2px #C9B070 inset;
          transform: translateY(-1px);
        }

        /* Dots centered and gold for active */
        .thumbs-wrap .flickity-page-dots {
          position: absolute; left: 50%; transform: translateX(-50%);
          bottom: -26px; display: flex; gap: 10px;
        }
        .thumbs-wrap .flickity-page-dots .dot {
          width: 8px; height: 8px; border-radius: 9999px;
          background: #C9CED4; opacity: 1; transition: width .2s ease, background .2s ease;
        }
        .thumbs-wrap .flickity-page-dots .dot.is-selected { background: #C9B070; width: 12px; }
      `}</style>

      <div className="max-w-[1150px] mx-auto px-4 md:px-6">
        {/* header */}
        <div className="text-center">
          <span className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-widest uppercase px-4 py-2 rounded-full bg-white shadow-sm border border-black/5 text-[#8D8452]">
            <span className="text-[14px]">◦</span> Client Testimonials
          </span>
          <h2 className="mt-3 text-3xl md:text-[40px] font-extrabold">
            What Our{' '}
            <span className="bg-gradient-to-r from-[#B6A45A] to-[#DCCB91] bg-clip-text text-transparent">
              Clients Say
            </span>
          </h2>
          <p className="mt-2 text-gray-600">
            Trusted by government, corporate, and individual clients across Qatar
          </p>
        </div>

        {/* MAIN card slider (unchanged layout) */}
        <div className="relative mt-8 md:mt-10">
          <div ref={mainRef} className="main-carousel carousel">
            {DATA.map((t) => (
              <div key={t.id} className="carousel-cell">
                <div className="rounded-[22px] bg-white border border-black/5 shadow-[0_45px_120px_-40px_rgba(0,0,0,0.25)] p-6 md:p-9">
                  <div className="grid grid-cols-1 md:grid-cols-[1fr_360px] gap-10">
                    {/* left */}
                    <div className="min-w-0">
                      <span
                        className="inline-grid h-[56px] w-[56px] place-items-center rounded-[14px] text-white shadow border border-white/40"
                        style={{ background: 'linear-gradient(180deg,#F5E7B5 0%, #C9B070 100%)' }}
                        aria-hidden
                      >
                        <svg width="24" height="24" viewBox="0 0 24 24" className="fill-white">
                          <path d="M7.2 6C5.4 6 4 7.5 4 9.4c0 1.8 1.3 3.2 3 3.5-.2 1.7-1.3 3.1-3 3.9v1.7c3.3-1.2 5.4-4 5.4-7.6C9.4 8 8.5 6 7.2 6zm9.6 0c-1.8 0-3.2 1.5-3.2 3.4 0 1.8 1.3 3.2 3 3.5-.2 1.7-1.3 3.1-3 3.9v1.7c3.3-1.2 5.4-4 5.4-7.6 0-3-.9-5-2.2-5z"/>
                        </svg>
                      </span>
                      <blockquote className="mt-6 text-[#2b2f32] text-[18px] leading-8">{t.quote}</blockquote>
                      <div className="mt-6">
                        <span className="inline-flex items-center gap-2 rounded-full bg-[#EEE8D2] text-[#7b744b] pl-2 pr-3 py-1 text-[12px] font-semibold">
                          <span className="grid h-5 w-5 place-items-center rounded-full text-white text-[12px] shadow border border-white/40"
                                style={{ background: 'linear-gradient(180deg,#F5E7B5,#C9B070)' }}>✓</span>
                          {t.segment}
                        </span>
                      </div>
                      <div className="mt-4"><Stars v={t.rating} /></div>
                    </div>

                    {/* right */}
                    <div className="md:pl-2">
                      <div className="relative">
                        <img src={t.avatar} alt={t.name}
                          className="h-[240px] w-full object-cover rounded-[18px] border-4 border-white shadow-[0_18px_44px_-20px_rgba(0,0,0,.35)]" />
                        <span className="absolute right-[-12px] bottom-5 grid h-8 w-8 place-items-center rounded-full text-white text-sm shadow-md border border-white/50"
                              style={{ background: 'linear-gradient(180deg,#F5E7B5,#C9B070)' }}>✓</span>
                      </div>
                      <div className="mt-5 text-center md:text-left">
                        <div className="text-[22px] font-extrabold text-[#2b2f32]">{t.name}</div>
                        <div className="text-sm text-[#7C8B95] font-semibold">{shortRole(t.role)}</div>
                        <div className="text-sm text-[#9AA3A7]">{t.caseType}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* centered round nav buttons under the card */}
          {ready && (
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-4">
              <button onClick={prev} className="h-11 w-11 grid place-items-center rounded-full bg-[#EEF1F3] border border-black/10 text-[#5d6470] hover:bg-[#E9ECEF]" aria-label="Previous">
                <svg width="18" height="18" viewBox="0 0 24 24" className="fill-current"><path d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>
              </button>
              <button onClick={next} className="h-11 w-11 grid place-items-center rounded-full bg-[#EEF1F3] border border-black/10 text-[#5d6470] hover:bg-[#E9ECEF]" aria-label="Next">
                <svg width="18" height="18" viewBox="0 0 24 24" className="fill-current"><path d="m8.59 16.59 1.41 1.41L16 12 10 6 8.59 7.41 12.17 11z"/></svg>
              </button>
            </div>
          )}
        </div>

        {/* THUMBS: now exactly like your screenshot */}
        <div className="mt-14 thumbs-wrap relative">
          <div ref={navRef} className="thumbs-carousel carousel">
            {DATA.map((t) => {
              // map 5-star rating down to 3-star mini row (5 -> 3, 4 -> 2 or 3 depending rounding)
              const mini = Math.max(1, Math.round((t.rating / 5) * 3))
              return (
                <div key={t.id} className="carousel-cell">
                  <div className="thumb-card text-center">
                    <img src={t.avatar} alt={t.name} className="avatar mx-auto" />
                    <div className="mt-3 font-semibold text-[#2b2f32]">{t.name}</div>
                    <div className="text-[12px] text-[#7C8B95]">{shortRole(t.role)}</div>
                    <StarsMini v={mini} outOf={3} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

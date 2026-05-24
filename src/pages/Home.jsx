import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import logo from '../Images/logo.png'



/* ── Scroll-reveal hook ── */
function useInView(threshold = 0.15) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect() } },
      { threshold }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [threshold])
  return [ref, visible]
}

/* ── Fade-in wrapper ── */
function FadeIn({ children, delay = 0, className = '' }) {
  const [ref, visible] = useInView()
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}
import BG from '../Images/BG.png'
/* ── Hero Section ── */
function HeroSection() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center overflow-hidden">
      {/* Dark background with overlay */}
      <div className="absolute inset-0 bg-scoop-dark">
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent z-10" />
        {/* Simulated drink photo background */}
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background: 'radial-gradient(ellipse at 70% 50%, #1b150e 0%, #1a1a1a 60%, #0a0a0a 100%)',
          }}
        />
        
        <img src={BG} alt="" />
        {/* Decorative circle (represents the cup/drink) */}
        <div className="absolute right-0 bottom-0 w-[55%] h-full hidden md:flex items-end justify-center overflow-hidden">
          <div
            className="w-full h-full"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(27, 17, 8, 0.5) 0%, transparent 70%)',
            }}
          />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 w-full pt-16">
        <div className="max-w-xl">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-script italic text-white leading-tight mb-4 animate-fade-in-up">
            Taste Worth Sharing
          </h1>
          <div className="flex items-center gap-4 mb-8 animate-fade-in-up delay-200">
            <p className="text-white text-xl sm:text-2xl font-bold tracking-widest uppercase">
              SCOOP BAR
            </p>
            <div className="w-10 h-10 rounded-full border-2 border-dashed border-white flex items-center justify-center">
              <div className="">
                <img src={logo} alt="" />
              </div>
            </div>
          </div>
          <div className="animate-fade-in-up delay-300">
            <Link
              to="/menu"
              className="inline-block border border-white text-white px-8 py-2.5 rounded-full hover:bg-white hover:text-scoop-dark transition-all duration-300 text-sm font-medium tracking-wider"
            >
              Visit Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}


import food from '../Images/foodIcon.png'
import drink from '../Images/drinkIcon.png'
import ice from '../Images/IceCIcon.png'

/* ── Choose What You Like ── */
function ChooseSection() {
  const categories = [
    {
      title: 'Ice Cream',
      icon: (
      <img 
    src={ice}
    alt="icon" 
    className="w-20 h-20 mx-auto mb-3" 
  />

      ),
    },
    {
      title: 'Food',
      icon: (
       <img 
    src={food}
    alt="icon" 
    className="w-20 h-20 mx-auto mb-3" 
  />
      ),
    },
    {
      title: 'Drinks',
      icon: (
     <img 
    src={drink}
    alt="icon" 
    className="w-20 h-20 mx-auto mb-3 " 
  />


      ),
    },
  ]

  return (
    <section className="pb-20 bg-white">
      <div className="  ">
        <FadeIn>
         <h2 className="h-20 w-[100%] text-2xl md:text-3xl font-bold text-center mb-12 pt-5 text-white bg-neutral-900">
  Choose what you like
</h2>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto ">
          {categories.map((cat, i) => (
            <FadeIn key={cat.title} delay={i * 100}>
              <div className="bg-gray-200 border border-gray-200 rounded-xl p-8 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer group">
                <div className="text-gray-700 group-hover:text-scoop-dark transition-colors">
                  {cat.icon}
                </div>
                <p className="font-semibold text-scoop-dark mb-2">{cat.title}</p>
                <Link to="/menu" className="text-scoop-red text-sm font-medium hover:underline">
                  Read More &gt;
                </Link>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
import iceF2 from '../Images/IceF2.png'
import iceF1 from '../Images/iceF1.png'
import iceF3 from '../Images/iceF3.png'
/* ── Photo Gallery Strip ── */
function GalleryStrip() {
  const photos = [
    { 
      label: 'Shakes & Fries',
      image: iceF1
    },
    { 
      label: 'Ice Cream',
      image: iceF2
    },
    { 
      label: 'Desserts',
      image: iceF3
    },
  ]

  return (
    <section className="grid grid-cols-1 sm:grid-cols-3 h-64 sm:h-80 gap-4">
      {photos.map((p, i) => (
        <FadeIn key={i} delay={i * 100}>
          <div className="h-64 sm:h-80 relative overflow-hidden ">
            {/* Background image */}
            <img
              src={p.image}
              alt={p.label}
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/40" />

            {/* Label */}
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <span className="text-white text-sm font-semibold drop-shadow">
                {p.label}
              </span>
            </div>
          </div>
        </FadeIn>
      ))}
    </section>
  )
}

/* ── Why Choose Us ── */
function WhyChooseUs() {
  return (
    <section className="bg-gray-100 py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <FadeIn>
          <div className="bg-scoop-dark text-white rounded-xl p-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
              Why Choose Us?
            </h2>
            <p className="text-gray-300 leading-relaxed mb-8">
              We craft high quality ice cream, refreshing drinks, and tasty snacks using the finest
              ingredients making every scoop and sip truly satisfying.
            </p>
            <Link
              to="/about"
              className="inline-block border border-white text-white px-7 py-2 rounded-full hover:bg-white hover:text-scoop-dark transition-all duration-300 text-sm font-medium tracking-wider"
            >
              Learn More
            </Link>
          </div>
        </FadeIn>

        <FadeIn delay={200}>
          <p className="text-gray-600 leading-relaxed text-lg">
            We serve high-quality, carefully crafted treats designed to satisfy your cravings. From
            creamy ice cream to refreshing drinks, every item is made to deliver a delicious and
            memorable experience.
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
import iceF4 from '../Images/iceF4.png'

/* ── Milkshake Feature ── */
function MilkshakeFeature() {
  return (
    <section className="w-full bg-[#1c1c1c]">
      <div className="flex flex-col md:flex-row w-full">

        {/* LEFT: IMAGE */}
        
        <div className="md:w-1/2 w-full h-[110px] md:h-[360px] pt-10">
          <img
            src={iceF4}
            alt="Milkshake"
            className="w-full h-full object-cover  rounded-tr-[420px] "
          />
        </div>
        

        {/* RIGHT: TEXT PANEL */}
        
        <div className="md:w-1/2 w-full bg-[#1c1c1c] flex items-center">
          <div className="px-6 md:px-16 py-10 max-w-lg">
            <p className="text-white text-lg md:text-2xl leading-relaxed font-light">
              From classic favorites to unique blends, our milkshakes are made to
              satisfy your cravings with every creamy sip.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
import bg2 from '../Images/bg2.png'
/* ── Come Visit Banner ── */
function VisitBanner() {
  return (
    <section className="relative py-16 px-6 overflow-hidden gap-4 mt-5">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:`url(${bg2})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      <div className="relative z-10 text-center">
        <FadeIn>
          <p className="text-white/80 text-sm mb-4 tracking-widest uppercase">
            Cool treats, fresh fruits, and creamy delights all in one scoop bar.
          </p>
          
          <Link
            to="/contact"
            className="inline-block border border-white text-white px-8 py-2.5 rounded-full hover:bg-white hover:text-scoop-dark transition-all duration-300 text-sm font-medium tracking-wider"
          >
            Come Visit Us
          </Link>
        </FadeIn>
      </div>
    </section>
  )
}
import drink1 from '../Images/drink1.png'
import IceF5 from '../Images/IceF5.png'
/* ── Taste the Refreshment ── */
function TasteRefreshment() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-scoop-dark rounded-2xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {/* Left — photo placeholder */}
            <div
              className="h-64 md:h-auto"
              style={{
                 backgroundImage:`url(${drink1})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
              }}
            />
            {/* Right — text */}
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <h2 className="text-white text-2xl md:text-3xl font-bold mb-4">
                Taste the Refreshment
              </h2>
              <p className="text-gray-300 leading-relaxed mb-6">
                Take a break and treat yourself to something special. Our drinks are made to
                refresh, energize, and satisfy, whether you prefer something creamy, icy, or full
                of bold flavor. Perfect for any time of day, every sip is a moment to enjoy.
              </p>
              <Link to="/menu" className="text-scoop-red font-semibold hover:underline text-sm">
                Read more
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Great Drinks + Food ── */
function DrinksFoodSection() {
  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="bg-scoop-dark rounded-2xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {/* Left text */}
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <h2 className="text-white text-2xl md:text-3xl font-bold mb-4">
                Great drinks paired with satisfying food
              </h2>
              <p className="text-gray-300 leading-relaxed mb-6">
                Enjoy the perfect pairing of delicious drinks and satisfying food, all made to
                brighten your day. From rich, freshly brewed coffee and refreshing beverages to
                tasty snacks and meals, every item is prepared with care and quality ingredients.
                Whether you're here for a quick bite or a relaxing break, we have something for
                every craving.
              </p>
              <Link to="/menu" className="text-scoop-red font-semibold hover:underline text-sm">
                Read more
              </Link>
            </div>
            {/* Right — photo placeholder */}
            <div
              className="h-64 md:h-auto"
              style={{
                 backgroundImage:`url(${IceF5})`,
                 backgroundSize: 'cover',
                 backgroundPosition: 'center',
                 backgroundRepeat: 'no-repeat',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Must Try Favorites ── */
import drinks from '../Images/drinks.png'
import IceC from '../Images/IceC.png'
import fries from '../Images/fries.png'

function MustTrySection() {
  const items = [
    {
      tag: 'ICE CREAM',
      tagline: 'Life is better with ice cream.',
      bg: '#e8a0c0',
      dark: '#c06080',
      image: drinks,
    },
    {
      tag: 'FRIES',
      tagline: 'Every bite is a crunch of joy.',
      bg: '#c03020',
      dark: '#802010',
      image: fries,
    },
    {
      tag: 'LEMONADE',
      tagline: 'When life gives you lemons make lemonade.',
      bg: '#40c8e0',
      dark: '#2080a0',
      image: IceC,
    },
  ]

  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <h2 className="text-2xl font-bold text-scoop-red mb-8">
            Must-Try Favorites of the Day
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {items.map((item, i) => (
            <FadeIn key={item.tag} delay={i * 100}>
              <div className="bg-scoop-dark rounded-xl overflow-hidden flex items-center gap-4 p-4 hover:scale-105 transition-transform duration-300">
                {/* Mini card image */}
                <div
                  className="w-24 h-24 rounded-lg flex-shrink-0 overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${item.bg}, ${item.dark})`,
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.tag}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-white font-bold text-base mb-1">{item.tag}</h3>
                  <p className="text-gray-400 text-sm leading-snug">{item.tagline}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Main Export ── */
export default function Home() {
  return (
    <>
      <HeroSection />
      <ChooseSection />
      <GalleryStrip />
      <WhyChooseUs />
      <MilkshakeFeature />
      <VisitBanner />
      <TasteRefreshment />
      <DrinksFoodSection />
      <MustTrySection />
    </>
  )
}

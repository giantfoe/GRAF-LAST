import React, { useEffect, useRef, useState } from 'react';
import { Phone, MapPin, Instagram, Facebook, Mail, X, Menu, MessageCircle, ChevronDown } from 'lucide-react';
import { useCountUp } from '@/hooks/useCountUp';
import { Button } from '@/components/ui/neon-button';
import { Testimonials } from '@/components/ui/testimonials';
import { Features } from '@/components/ui/features';
import { SocialFeed } from '@/components/ui/social-feed';

const GraftonHomeBeast: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [navTextColor, setNavTextColor] = useState<'white' | 'blue'>('white');
  const heroRef = useRef<HTMLElement>(null);
  const featuresRef = useRef<HTMLElement>(null);
  const featuresOrderRef = useRef<HTMLElement>(null);
  const lifestyleRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const socialRef = useRef<HTMLDivElement>(null);
  const faqRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  // Counter hooks
  const customers = useCountUp(50000, 2500);
  const bottles = useCountUp(1000000, 2500);

  useEffect(() => {
    const preloadAssets = async () => {
      const assets = [
        '/freepik__slowly-undulating-waves-of-blue-hues-flow-graceful__35901.mp4', // hero video
        '/yep.svg', // hero logo
        '/IMG_3985.jpg', // product image
        '/IMG_3986.jpg', // lifestyle image
        '/logo.png', // used in loading and footer
      ];

      const promises = assets.map(asset => {
        return new Promise<void>((resolve, reject) => {
          if (asset.endsWith('.mp4')) {
            const video = document.createElement('video');
            video.preload = 'metadata';
            video.src = asset;
            video.onloadeddata = () => resolve();
            video.onerror = reject;
          } else {
            const img = new Image();
            img.src = asset;
            img.onload = () => resolve();
            img.onerror = reject;
          }
        });
      });

      try {
        await Promise.all(promises);
        setIsLoading(false);
      } catch (error) {
        console.error('Asset loading failed:', error);
        setIsLoading(false); // still proceed
      }
    };

    preloadAssets();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);

      // Calculate scroll progress
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (currentScrollY / windowHeight) * 100;
      setScrollProgress(scrolled);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && showOrderModal) {
        setShowOrderModal(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showOrderModal]);

  // Navigation text color based on active section and scroll position
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const sections = [
        { ref: heroRef, color: 'white' },
        { ref: featuresRef, color: 'white' }, // our products
        { ref: featuresOrderRef, color: 'blue' }, // how to order
        { ref: lifestyleRef, color: 'blue' },
        { ref: statsRef, color: 'blue' },
        { ref: testimonialsRef, color: 'blue' },
        { ref: faqRef, color: 'blue' },
        { ref: contactRef, color: 'blue' },
      ];

      let sectionColor: 'white' | 'blue' = 'white'; // default
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section.ref.current) {
          const rect = section.ref.current.getBoundingClientRect();
          if (rect.top <= 80 && rect.bottom > 80) {
            sectionColor = section.color as 'white' | 'blue';
            break;
          }
        }
      }

      // When scrolled, use blue text for readability on light nav background
      const finalColor = currentScrollY > 50 ? 'blue' : sectionColor;
      setNavTextColor(finalColor);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // initial call
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);



  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Simulate success or error
    if (Math.random() > 0.5) {
      setShowOrderModal(false);
      // Could show success message
    } else {
      setSubmitError('Something went wrong. Please try again.');
    }

    setIsSubmitting(false);
  };

  // Focus management for modal
  useEffect(() => {
    if (showOrderModal) {
      document.body.style.overflow = 'hidden';
      const firstInput = document.querySelector('input') as HTMLInputElement;
      if (firstInput) firstInput.focus();
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [showOrderModal]);



  // Loading Screen
  if (isLoading) {
    return (
      <div className="fixed inset-0 z-[9999] bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="mb-6 mx-auto animate-pulse">
            <img
              src="/logo.png"
              alt="Grafton Water Logo"
              className="h-16 md:h-20 w-auto mx-auto"
            />
          </div>
          <p className="text-gray-600">Pure Spring Water From Salone</p>
          <div className="mt-8 w-48 h-1 bg-gray-200 rounded-full mx-auto overflow-hidden">
            <div className="h-full bg-blue-600 rounded-full animate-pulse" style={{ width: '60%' }} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-1 bg-gray-200">
        <div 
          className="h-full bg-gradient-to-r from-blue-600 to-cyan-500 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Floating CTA Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        <a
          href={`https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER || '232XXXXXXXX'}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full shadow-lg hover:shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110"
        >
          <MessageCircle className="w-7 h-7 text-white" />
          <span className="absolute right-full mr-3 bg-gray-900 text-white px-3 py-1 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Chat on WhatsApp
          </span>
        </a>
        <button
          onClick={() => setShowOrderModal(true)}
          className="group w-14 h-14 bg-blue-600 hover:bg-blue-700 rounded-full shadow-lg hover:shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 animate-pulse-slow"
          aria-label="Open order modal"
        >
          <Phone className="w-6 h-6 text-white" />
          <span className="absolute right-full mr-3 bg-gray-900 text-white px-3 py-1 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Order Now
          </span>
        </button>
      </div>

      {/* Order Modal */}
      {showOrderModal && (
        <div className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in" onClick={() => setShowOrderModal(false)}>
          <div className="bg-white rounded-3xl max-w-md w-full p-8 relative animate-slide-up" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setShowOrderModal(false)}
              className="absolute top-4 right-4 w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="text-center mb-6">
              <div className="mb-4">
                <img
                  src="/logo.png"
                  alt="Grafton Water Logo"
                  className="h-12 w-auto mx-auto"
                />
              </div>
              <h3 className="text-2xl font-bold font-display mb-2">Order Grafton Water</h3>
              <p className="text-gray-600">Fill out the form and we'll deliver to you!</p>
            </div>

            <form className="space-y-4" onSubmit={handleOrderSubmit}>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Your Name</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                <input
                  type="tel"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder={import.meta.env.VITE_PHONE_PLACEHOLDER || "+232 XX XXX XXXX"}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Delivery Address</label>
                <textarea
                  rows={3}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
                  placeholder="Your address in Freetown"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Quantity</label>
                <select required className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all">
                  <option>1 Pack (12 bottles)</option>
                  <option>2 Packs (24 bottles)</option>
                  <option>5 Packs (60 bottles)</option>
                  <option>10+ Packs (Bulk Order)</option>
                </select>
              </div>
              {submitError && (
                <div className="text-red-600 text-sm">{submitError}</div>
              )}
              <Button
                type="submit"
                variant="solid"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Placing Order...' : 'Place Order'}
              </Button>
            </form>
          </div>
        </div>
      )}

      {/* Premium Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrollY > 50 ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
          backdropFilter: scrollY > 50 ? 'blur(24px) saturate(200%)' : 'none',
          border: scrollY > 50 ? '1px solid rgba(255, 255, 255, 0.15)' : 'none',
          boxShadow: scrollY > 50 ? `
            0 4px 24px rgba(0, 0, 0, 0.06),
            inset 0 1px 0 rgba(255, 255, 255, 0.3),
            inset 0 -1px 0 rgba(0, 0, 0, 0.02)
          ` : 'none',
        }}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="/" className="flex items-center">
            <img
              src="/GRAFTON_HERO_LOGO.svg"
              alt="Grafton Water"
              className="h-16 md:h-20 w-auto"
            />
          </a>
            <div className="hidden md:flex space-x-8 text-sm font-medium">
              <a href="#about" className={`${navTextColor === 'white' ? 'text-white' : 'text-blue-600'} hover:text-blue-400 transition-colors`}>About</a>
              <a href="#products" className={`${navTextColor === 'white' ? 'text-white' : 'text-blue-600'} hover:text-blue-400 transition-colors`}>Products</a>
              <a href="#testimonials" className={`${navTextColor === 'white' ? 'text-white' : 'text-blue-600'} hover:text-blue-400 transition-colors`}>Reviews</a>
              <a href="#social" className={`${navTextColor === 'white' ? 'text-white' : 'text-blue-600'} hover:text-blue-400 transition-colors`}>Social</a>
              <a href="#faq" className={`${navTextColor === 'white' ? 'text-white' : 'text-blue-600'} hover:text-blue-400 transition-colors`}>FAQ</a>
              <a href="#contact" className={`${navTextColor === 'white' ? 'text-white' : 'text-blue-600'} hover:text-blue-400 transition-colors`}>Contact</a>
           </div>
          <button
            onClick={() => setShowOrderModal(true)}
            className="group hidden md:inline-flex items-center gap-3 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold text-base transition-all duration-500 shadow-xl hover:shadow-blue-500/50 hover:scale-[1.05] whitespace-nowrap"
          >
            <span className="tracking-wide">Order Now</span>
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center"
          >
            <Menu className={`w-6 h-6 ${navTextColor === 'white' ? 'text-white' : 'text-blue-600'}`} />
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 py-4 animate-slide-up">
            <div className="px-6 space-y-3">
                <a href="#about" className="block py-2 text-gray-700 hover:text-blue-600 font-medium" onClick={() => setMobileMenuOpen(false)}>About</a>
                <a href="#products" className="block py-2 text-gray-700 hover:text-blue-600 font-medium" onClick={() => setMobileMenuOpen(false)}>Products</a>
                <a href="#testimonials" className="block py-2 text-gray-700 hover:text-blue-600 font-medium" onClick={() => setMobileMenuOpen(false)}>Reviews</a>
                <a href="#social" className="block py-2 text-gray-700 hover:text-blue-600 font-medium" onClick={() => setMobileMenuOpen(false)}>Social</a>
                <a href="#faq" className="block py-2 text-gray-700 hover:text-blue-600 font-medium" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
                <a href="#contact" className="block py-2 text-gray-700 hover:text-blue-600 font-medium" onClick={() => setMobileMenuOpen(false)}>Contact</a>
              <button
                onClick={() => { setShowOrderModal(true); setMobileMenuOpen(false); }}
                className="group w-full mt-3 inline-flex items-center justify-center gap-3 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold text-base transition-all duration-500 shadow-xl hover:shadow-blue-500/50 hover:scale-[1.05] whitespace-nowrap"
              >
                <span className="tracking-wide">Order Now</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section - Premium Portfolio Typography */}
      <section ref={heroRef} className="relative h-screen flex items-center overflow-hidden">
        {/* Video Background */}
        <video 
          className="absolute inset-0 w-full h-full object-cover z-0"
          autoPlay 
          muted 
          loop 
          playsInline
        >
          <source src="/freepik__slowly-undulating-waves-of-blue-hues-flow-graceful__35901.mp4" type="video/mp4" />
        </video>
        
        {/* Lighter overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/50 z-5" />

        {/* Content */}
        <div className="relative z-10 w-full h-full flex items-center justify-center px-8 md:px-16">
          {/* Quality Tape Banner */}
          <div className="absolute bottom-20 left-[-10%] right-[-10%] z-20 overflow-hidden bg-white transform -rotate-6">
            <div className="whitespace-nowrap animate-scroll font-semibold text-xl text-blue-600 py-3">
              PREMIUM QUALITY GRAFTON WATER - AUTHORIZED SPRING SOURCE • PREMIUM QUALITY GRAFTON WATER - AUTHORIZED SPRING SOURCE • PREMIUM QUALITY GRAFTON WATER - AUTHORIZED SPRING SOURCE • PREMIUM QUALITY GRAFTON WATER - AUTHORIZED SPRING SOURCE • PREMIUM QUALITY GRAFTON WATER - AUTHORIZED SPRING SOURCE • PREMIUM QUALITY GRAFTON WATER - AUTHORIZED SPRING SOURCE • PREMIUM QUALITY GRAFTON WATER - AUTHORIZED SPRING SOURCE • PREMIUM QUALITY GRAFTON WATER - AUTHORIZED SPRING SOURCE • PREMIUM QUALITY GRAFTON WATER - AUTHORIZED SPRING SOURCE • PREMIUM QUALITY GRAFTON WATER - AUTHORIZED SPRING SOURCE •
            </div>
          </div>
          <div className="w-full max-w-5xl text-center">

            
            {/* Main Heading - Premium Portfolio Style */}
            <div className="mb-10 space-y-4 text-center">
               {/* Hero Logo - PNG */}
               <div className="animate-slide-up text-center relative" style={{ animationDelay: '0.1s' }}>
                 <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-transparent to-cyan-600/20 blur-3xl rounded-full" />
                  <img
                    src="/yep.svg"
                    alt="GRAFTON"
                    className="h-[62px] md:h-[82px] lg:h-[113px] xl:h-[154px] w-auto mx-auto filter brightness-0 invert drop-shadow-2xl"
                  />
               </div>
            </div>

             {/* Bottom Row - Description + CTA in Glass Pill */}
             <div className="flex justify-center">
               <div
                 className="inline-flex flex-col md:flex-row md:items-center md:justify-between gap-8 md:gap-12 p-8 md:p-10 animate-slide-up rounded-full md:rounded-[60px] relative overflow-hidden"
                 style={{
                   animationDelay: '0.2s',
                   background: 'rgba(255, 255, 255, 0.08)',
                   backdropFilter: 'blur(28px) saturate(220%)',
                   border: '1px solid rgba(255, 255, 255, 0.15)',
                   boxShadow: `
                     0 12px 40px rgba(0, 0, 0, 0.15),
                     inset 0 1px 0 rgba(255, 255, 255, 0.4),
                     inset 0 -1px 0 rgba(0, 0, 0, 0.03),
                     0 0 60px rgba(59, 130, 246, 0.1)
                   `,
                 }}
               >
                 {/* Subtle inner glow */}
                 <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-transparent to-cyan-500/5 rounded-full md:rounded-[60px]" />

                 {/* Description */}
                 <div className="flex-1 max-w-lg relative z-10">
                   <p className="text-xl md:text-2xl text-white/95 leading-relaxed font-light text-center md:text-left tracking-wide">
                     Sierra Leone's finest natural spring water, delivering unparalleled purity and taste to discerning palates worldwide.
                   </p>
                   <div className="mt-4 flex items-center justify-center md:justify-start gap-4 text-sm text-white/70">
                     <div className="flex items-center gap-2">
                       <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                       <span>Natural Source</span>
                     </div>
                     <div className="flex items-center gap-2">
                       <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                       <span>Lab Tested</span>
                     </div>
                     <div className="flex items-center gap-2">
                       <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                       <span>Premium Quality</span>
                     </div>
                   </div>
                 </div>

                 {/* Premium CTA Button */}
                 <div className="relative z-10">
                   <Button
                     onClick={() => setShowOrderModal(true)}
                     variant="solid"
                     size="lg"
                     className="rounded-full shadow-2xl shadow-blue-500/30 hover:shadow-blue-500/50"
                   >
                     <span className="tracking-wider font-semibold">Order Now</span>
                     <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                       <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                     </svg>
                   </Button>

                  </div>
                </div>
              </div>
            </div>
         </div>
       </section>



      {/* Product Showcase with 3D Effect */}
      <section
        id="products"
        data-animate
        className="py-32 bg-gradient-to-b from-blue-600 to-blue-800 relative overflow-hidden"
      >
        
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("/Gemini_Generated_Image_y9ne12y9ne12y9ne.png")`,
            backgroundSize: '120%',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            transform: 'scale(1.05)',
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 font-display">
              Our Products
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Available in multiple sizes to fit your lifestyle
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-3xl blur-3xl opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
              <div
                className="relative rounded-3xl p-12 border transition-all duration-500 hover:scale-105"
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  backdropFilter: 'blur(20px) saturate(180%)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  boxShadow: `
                    0 8px 32px rgba(0, 0, 0, 0.08),
                    inset 0 1px 0 rgba(255, 255, 255, 0.25),
                    inset 0 -1px 0 rgba(0, 0, 0, 0.02)
                  `,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
                  e.currentTarget.style.backdropFilter = 'blur(24px) saturate(200%)';
                  e.currentTarget.style.boxShadow = `
                    0 12px 40px rgba(0, 0, 0, 0.12),
                    inset 0 1px 0 rgba(255, 255, 255, 0.4),
                    inset 0 -1px 0 rgba(0, 0, 0, 0.05)
                  `;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                  e.currentTarget.style.backdropFilter = 'blur(20px) saturate(180%)';
                  e.currentTarget.style.boxShadow = `
                    0 8px 32px rgba(0, 0, 0, 0.08),
                    inset 0 1px 0 rgba(255, 255, 255, 0.25),
                    inset 0 -1px 0 rgba(0, 0, 0, 0.02)
                  `;
                }}
              >
                <img
                  src="/IMG_3985.jpg"
                  alt="Assortment of Grafton Spring Water bottles in different sizes"
                  className="w-full h-auto transform transition-transform duration-700 group-hover:scale-110 group-hover:rotate-2"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="text-white space-y-8">
              <div className="space-y-4">
                <h3 className="text-4xl font-bold font-display">Grafton Spring Water</h3>
                <p className="text-xl text-blue-100 leading-relaxed">
                  Crisp, refreshing, and naturally mineral-rich. Our water is carefully bottled at the source 
                  to preserve its natural purity and taste.
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="text-2xl font-semibold">Available Sizes:</h4>
                <div className="grid grid-cols-2 gap-4">
                  {['500ml', '1L', '1.5L', 'Bulk Orders'].map((size, idx) => (
                    <div key={idx} className="bg-white/10 backdrop-blur-md rounded-2xl p-4 md:p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 cursor-pointer min-h-[44px] flex items-center justify-center">
                      <span className="text-lg font-semibold">{size}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Button
                onClick={() => setShowOrderModal(true)}
                variant="solid"
                size="lg"
                className="w-full md:w-auto mt-8"
              >
                Order Now
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Why Choose Grafton */}
      <Features ref={featuresOrderRef} />

      {/* Lifestyle Image Section */}
      <section
        id="lifestyle"
        data-animate
        className="py-32 bg-white"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight font-display">
                Always Fresh,
                <br />
                Always Ready
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                Whether you're at home, work, or on the go, Grafton Water keeps you hydrated 
                with pure, refreshing taste. Perfect for families, offices, and events.
              </p>
              
              <div className="pt-6 space-y-4">
                {[
                  'Eco-friendly recyclable bottles',
                  'Convenient sizes for any occasion',
                  'Trusted by thousands across Sierra Leone',
                ].map((point, idx) => (
                  <div key={idx} className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-lg text-gray-700">{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500" />
              <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                <img
                  src="/IMG_3986.jpg"
                  alt="People enjoying Grafton Water in their daily lives"
                  className="w-full h-auto transform transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section with Animated Counters */}
      <section
        id="stats"
        data-animate
        className="py-24 bg-gradient-to-br from-blue-900 to-blue-950 text-white relative overflow-hidden"
      >
        
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("/Gemini_Generated_Image_y9ne12y9ne12y9ne.png")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="group" ref={customers.ref}>
              <div className="text-5xl md:text-6xl font-bold mb-3 bg-gradient-to-r from-blue-200 to-cyan-300 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300 font-display">
                {customers.count.toLocaleString()}+
              </div>
              <div className="text-lg text-blue-200">Happy Customers</div>
            </div>
            <div className="group">
              <div className="text-5xl md:text-6xl font-bold mb-3 bg-gradient-to-r from-blue-200 to-cyan-300 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300 font-display">
                100%
              </div>
              <div className="text-lg text-blue-200">Natural & Pure</div>
            </div>
            <div className="group">
              <div className="text-5xl md:text-6xl font-bold mb-3 bg-gradient-to-r from-blue-200 to-cyan-300 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300 font-display">
                24/7
              </div>
              <div className="text-lg text-blue-200">Customer Support</div>
            </div>
            <div className="group" ref={bottles.ref}>
              <div className="text-5xl md:text-6xl font-bold mb-3 bg-gradient-to-r from-blue-200 to-cyan-300 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300 font-display">
                {bottles.count.toLocaleString()}+
              </div>
              <div className="text-lg text-blue-200">Bottles Delivered</div>
            </div>
          </div>
        </div>
      </section>

       {/* Testimonials Section */}
       <div ref={testimonialsRef}>
         <Testimonials />
       </div>

       {/* Social Feed Section */}
       <div ref={socialRef}>
         <SocialFeed />
       </div>

      {/* FAQ Section */}
      <section
        ref={faqRef}
        id="faq"
        data-animate
        className="py-24 bg-gradient-to-br from-gray-50 to-blue-50"
      >
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4 font-display">
              Frequently Asked
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about Grafton Water
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: 'Where does Grafton Water come from?',
                a: 'Our water is sourced from natural springs in Grafton, Western Area Rural. We ensure the highest quality through careful extraction and bottling processes.',
              },
              {
                q: 'How do I place an order?',
                a: 'You can order through our website, WhatsApp, or call us directly. We deliver across Freetown and surrounding areas within hours.',
              },
              {
                q: 'What sizes do you offer?',
                a: 'We offer 500ml, 1L, and 1.5L bottles. Bulk orders for offices and events are also available with special pricing.',
              },
              {
                q: 'Is delivery free?',
                a: 'Free delivery is available for orders above a certain amount within Freetown. Contact us for specific delivery zones and pricing.',
              },
              {
                q: 'How is the water quality tested?',
                a: 'Our water undergoes regular laboratory testing to ensure it meets international safety and quality standards. Quality is our top priority.',
              },
            ].map((faq, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg"
              >
                <button
                  onClick={() => setActiveAccordion(activeAccordion === idx ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-blue-600 transition-transform duration-300 ${
                      activeAccordion === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    activeAccordion === idx ? 'max-h-48' : 'max-h-0'
                  }`}
                >
                  <div className="px-6 pb-5 text-gray-600 leading-relaxed">{faq.a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact/Footer Section */}
      <section ref={contactRef} id="contact" className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="space-y-6">
              <div>
                <img 
                  src="/logo.png" 
                  alt="Grafton Water" 
                  className="h-10 w-auto brightness-0 invert"
                />
              </div>
              <p className="text-gray-400 leading-relaxed">
                Pure Spring Water From Salone. 
                Quality you can trust, taste you'll love.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-blue-600 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-blue-600 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {['About Us', 'Products', 'Quality Assurance', 'Delivery Info', 'Careers', 'Contact'].map((link, idx) => (
                  <li key={idx}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Get In Touch</h4>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
                  <span className="text-gray-400">Grafton, Western Area Rural, Freetown, Sierra Leone</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-blue-400" />
                  <span className="text-gray-400">{import.meta.env.VITE_PHONE_NUMBER || '+232 XX XXX XXXX'}</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-blue-400" />
                  <span className="text-gray-400">{import.meta.env.VITE_EMAIL || 'info@graftonwater.sl'}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-16 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 Grafton Spring Water. All rights reserved. Made with 💙 in Sierra Leone.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GraftonHomeBeast;

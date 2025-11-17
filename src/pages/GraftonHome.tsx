import React, { useEffect, useRef, useState } from 'react';
import { Droplets, Award, Shield, Truck, Phone, MapPin, Instagram, Facebook, Mail } from 'lucide-react';

const GraftonHome: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -100px 0px' }
    );

    document.querySelectorAll('[data-animate]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const isVisible = (id: string) => visibleSections.has(id);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Premium Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrollY > 50 ? 'rgba(255, 255, 255, 0.95)' : 'transparent',
          backdropFilter: scrollY > 50 ? 'blur(20px)' : 'none',
          boxShadow: scrollY > 50 ? '0 4px 24px rgba(0, 0, 0, 0.06)' : 'none',
        }}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-400 rounded-xl flex items-center justify-center">
              <Droplets className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
              Grafton
            </span>
          </div>
          <div className="hidden md:flex space-x-8 text-sm font-medium">
            <a href="#about" className={`${scrollY > 50 ? 'text-gray-700' : 'text-white'} hover:text-blue-600 transition-colors`}>About</a>
            <a href="#products" className={`${scrollY > 50 ? 'text-gray-700' : 'text-white'} hover:text-blue-600 transition-colors`}>Products</a>
            <a href="#quality" className={`${scrollY > 50 ? 'text-gray-700' : 'text-white'} hover:text-blue-600 transition-colors`}>Quality</a>
            <a href="#contact" className={`${scrollY > 50 ? 'text-gray-700' : 'text-white'} hover:text-blue-600 transition-colors`}>Contact</a>
          </div>
          <button className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg">
            Order Now
          </button>
        </div>
      </nav>

      {/* Hero Section with Waterfall Background */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Waterfall Background Image with Ken Burns Effect */}
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center animate-ken-burns"
          style={{
            backgroundImage: `url('/waterfall-on-a-green-forest-2024-12-02-06-56-46-utc.jpg')`,
            backgroundPosition: 'center',
            backgroundSize: 'cover',
          }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/70 via-blue-800/50 to-blue-900/80" />
        
        {/* Animated Particles Effect */}
        <div className="absolute inset-0 opacity-30">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
              }}
            />
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto"
          style={{
            transform: `translateY(${scrollY * 0.5}px)`,
            opacity: 1 - scrollY / 500,
          }}>
          <div className="inline-block mb-6 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
            <span className="text-white text-sm font-medium">Pure Spring Water From Salone 🇸🇱</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 leading-tight">
            Purity in
            <br />
            <span className="bg-gradient-to-r from-blue-200 via-white to-blue-200 bg-clip-text text-transparent animate-pulse">
              Every Drop
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-2xl mx-auto font-light">
            Experience the pristine taste of Sierra Leone's finest natural spring water, 
            sourced from the heart of Grafton.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="group px-8 py-4 bg-white text-blue-600 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl flex items-center space-x-2">
              <span>Explore Our Story</span>
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
            <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-semibold text-lg transition-all duration-300 hover:bg-white hover:text-blue-600 hover:scale-105">
              View Products
            </button>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
              <div className="w-1.5 h-2 bg-white/70 rounded-full animate-pulse" />
            </div>
          </div>
        </div>
      </section>

      {/* Brand Promise Section */}
      <section
        id="promise"
        data-animate
        className={`py-24 bg-gradient-to-br from-gray-50 to-blue-50 transition-all duration-1000 ${
          isVisible('promise') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
              Why Choose Grafton?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We're not just water. We're a promise of purity, quality, and commitment to Sierra Leone.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                icon: <Droplets className="w-8 h-8" />,
                title: '100% Natural',
                description: 'Pure spring water from protected sources in Grafton',
                color: 'from-blue-500 to-cyan-500',
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: 'Lab Tested',
                description: 'Rigorous quality control and safety standards',
                color: 'from-cyan-500 to-teal-500',
              },
              {
                icon: <Award className="w-8 h-8" />,
                title: 'Premium Quality',
                description: 'International standards, local excellence',
                color: 'from-teal-500 to-green-500',
              },
              {
                icon: <Truck className="w-8 h-8" />,
                title: 'Fast Delivery',
                description: 'Across Freetown and beyond within hours',
                color: 'from-green-500 to-blue-500',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                style={{ animationDelay: `${index * 100}ms` }}>
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Showcase with 3D Effect */}
      <section
        id="products"
        data-animate
        className={`py-32 bg-gradient-to-b from-blue-600 to-blue-800 relative overflow-hidden transition-all duration-1000 ${
          isVisible('products') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}>
        
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Our Products
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Available in multiple sizes to fit your lifestyle
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Product Image */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-3xl blur-3xl opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
              <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl p-12 border border-white/20 hover:border-white/40 transition-all duration-500 hover:scale-105">
                <img
                  src="/IMG_3985.jpg"
                  alt="Grafton Water Bottles"
                  className="w-full h-auto transform transition-transform duration-700 group-hover:scale-110 group-hover:rotate-2"
                />
              </div>
            </div>

            {/* Product Details */}
            <div className="text-white space-y-8">
              <div className="space-y-4">
                <h3 className="text-4xl font-bold">Grafton Spring Water</h3>
                <p className="text-xl text-blue-100 leading-relaxed">
                  Crisp, refreshing, and naturally mineral-rich. Our water is carefully bottled at the source 
                  to preserve its natural purity and taste.
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="text-2xl font-semibold">Available Sizes:</h4>
                <div className="grid grid-cols-2 gap-4">
                  {['500ml', '1L', '1.5L', 'Bulk Orders'].map((size, idx) => (
                    <div key={idx} className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 cursor-pointer">
                      <span className="text-lg font-semibold">{size}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button className="w-full md:w-auto px-10 py-4 bg-white text-blue-600 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl mt-8">
                Order Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Lifestyle Image Section */}
      <section
        id="lifestyle"
        data-animate
        className={`py-32 bg-white transition-all duration-1000 ${
          isVisible('lifestyle') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold">
                REFRESHMENT REDEFINED
              </div>
              <h2 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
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
                  alt="Grafton Water Lifestyle"
                  className="w-full h-auto transform transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section
        id="stats"
        data-animate
        className={`py-24 bg-gradient-to-br from-blue-900 to-blue-950 text-white transition-all duration-1000 ${
          isVisible('stats') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: '50K+', label: 'Happy Customers' },
              { number: '100%', label: 'Natural & Pure' },
              { number: '24/7', label: 'Customer Support' },
              { number: '1M+', label: 'Bottles Delivered' },
            ].map((stat, idx) => (
              <div key={idx} className="group">
                <div className="text-5xl md:text-6xl font-bold mb-3 bg-gradient-to-r from-blue-200 to-cyan-300 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="text-lg text-blue-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact/Footer Section */}
      <section id="contact" className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Brand */}
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-400 rounded-xl flex items-center justify-center">
                  <Droplets className="w-7 h-7 text-white" />
                </div>
                <span className="text-3xl font-bold">Grafton</span>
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

            {/* Quick Links */}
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

            {/* Contact Info */}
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

export default GraftonHome;

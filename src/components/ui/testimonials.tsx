import React from "react";

const testimonials = [
  {
    title: "Crystal Clear Quality",
    quote: "Grafton Water has been our family's choice for over 2 years. The taste is pure and refreshing, and delivery is always on time. Best water in Freetown!",
    author: "Aminata Kamara",
    role: "Mother of 3, Wilberforce",
    avatar: "AK",
  },
  {
    title: "Perfect for My Business",
    quote: "I run a restaurant and Grafton Water is the only brand I trust. My customers notice the quality difference. Professional service every time.",
    author: "Mohamed Sesay",
    role: "Restaurant Owner, Lumley",
    avatar: "MS",
  },
  {
    title: "Reliable Delivery",
    quote: "I order bulk for my office every week. Never had a late delivery or quality issue. The team is professional and the water is always fresh.",
    author: "Fatmata Bangura",
    role: "Office Manager, Aberdeen",
    avatar: "FB",
  },
  {
    title: "Best Decision",
    quote: "Switched from another brand and never looked back. Grafton Water is pure, affordable, and the customer service is outstanding. Highly recommend!",
    author: "Ibrahim Koroma",
    role: "Business Owner, Grafton",
    avatar: "IK",
  },
  {
    title: "Love the Freshness",
    quote: "The water tastes so fresh and clean! You can tell it comes straight from natural springs. My kids love it too. Thank you Grafton Water!",
    author: "Mariama Conteh",
    role: "Nurse, Freetown",
    avatar: "MC",
  },
  {
    title: "Premium Quality",
    quote: "I've tried many water brands but Grafton is different. The quality is consistent and the bottles are always sealed perfectly. Worth every Leone!",
    author: "James Davies",
    role: "Teacher, Hill Station",
    avatar: "JD",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-gradient-to-br from-blue-50 via-white to-blue-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230066ff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-display">
            Trusted by thousands across Sierra Leone
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real stories from real customers who trust Grafton Water every day
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface TestimonialCardProps {
  title: string;
  quote: string;
  author: string;
  role: string;
  avatar: string;
}

function TestimonialCard({ title, quote, author, role, avatar }: TestimonialCardProps) {
  return (
    <div
      className="group relative rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 border"
      style={{
        background: 'rgba(255, 255, 255, 0.06)',
        backdropFilter: 'blur(20px) saturate(180%)',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        boxShadow: `
          0 8px 32px rgba(0, 0, 0, 0.08),
          inset 0 1px 0 rgba(255, 255, 255, 0.3),
          inset 0 -1px 0 rgba(0, 0, 0, 0.02)
        `,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
        e.currentTarget.style.backdropFilter = 'blur(24px) saturate(200%)';
        e.currentTarget.style.boxShadow = `
          0 12px 40px rgba(0, 0, 0, 0.12),
          inset 0 1px 0 rgba(255, 255, 255, 0.5),
          inset 0 -1px 0 rgba(0, 0, 0, 0.05)
        `;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.06)';
        e.currentTarget.style.backdropFilter = 'blur(20px) saturate(180%)';
        e.currentTarget.style.boxShadow = `
          0 8px 32px rgba(0, 0, 0, 0.08),
          inset 0 1px 0 rgba(255, 255, 255, 0.3),
          inset 0 -1px 0 rgba(0, 0, 0, 0.02)
        `;
      }}
    >
      {/* Glassmorphic shine effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/40 via-transparent to-transparent opacity-50" />
      
      {/* Quote Mark */}
      <div className="absolute top-4 right-4 text-6xl text-blue-400/30 font-serif leading-none">
        "
      </div>

      {/* Content */}
      <div className="relative z-10">
        <h3 className="text-xl font-bold text-gray-900 mb-3 font-display">
          {title}
        </h3>
        <p className="text-gray-800 leading-relaxed mb-6 text-sm">
          {quote}
        </p>

        {/* Author */}
        <div className="flex items-center gap-3 pt-4 border-t border-white/60">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-400 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
            <span className="text-white font-semibold text-sm">{avatar}</span>
          </div>
          <div>
            <div className="font-semibold text-gray-900 text-sm">{author}</div>
            <div className="text-xs text-gray-700">{role}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Testimonials;

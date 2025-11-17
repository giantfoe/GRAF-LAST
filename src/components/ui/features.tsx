import React from "react";
import { Truck, CheckCircle, Phone } from "lucide-react";

const features = [
  {
    icon: Phone,
    title: "Place Your Order",
    description: "Contact our team via phone, WhatsApp, or website to specify your quantity, preferred sizes, and delivery address with ease.",
    gradient: "from-blue-500 to-blue-600",
  },
  {
    icon: CheckCircle,
    title: "Order Confirmation",
    description: "Receive immediate confirmation with order details, estimated delivery time, and payment instructions for a seamless experience.",
    gradient: "from-blue-600 to-blue-700",
  },
  {
    icon: Truck,
    title: "Doorstep Delivery",
    description: "Our professional delivery team brings fresh, chilled Grafton water directly to your location within hours of confirmation.",
    gradient: "from-blue-500 to-cyan-500",
  },
];

export const Features = React.forwardRef<HTMLElement>((props, ref) => {
  return (
    <section ref={ref} className="py-24 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230066ff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4 font-display">
            How to Order & Delivery
          </h2>
          <p className="text-xl text-gray-600">
            Experience our streamlined ordering process: You order, we confirm, we deliver premium Grafton water to your doorstep.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
});

interface FeatureCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
  gradient: string;
}

function FeatureCard({ icon: Icon, title, description, gradient }: FeatureCardProps) {
  return (
    <div
      className="group relative rounded-3xl p-8 transition-all duration-500 hover:-translate-y-2 overflow-hidden"
      style={{
        background: 'rgba(255, 255, 255, 0.08)',
        backdropFilter: 'blur(24px) saturate(200%)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        boxShadow: `
          0 8px 32px rgba(0, 0, 0, 0.08),
          inset 0 1px 0 rgba(255, 255, 255, 0.4),
          inset 0 -1px 0 rgba(0, 0, 0, 0.02)
        `,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.12)';
        e.currentTarget.style.backdropFilter = 'blur(28px) saturate(220%)';
        e.currentTarget.style.boxShadow = `
          0 20px 60px rgba(0, 0, 0, 0.12),
          inset 0 1px 0 rgba(255, 255, 255, 0.6),
          inset 0 -1px 0 rgba(0, 0, 0, 0.05)
        `;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
        e.currentTarget.style.backdropFilter = 'blur(24px) saturate(200%)';
        e.currentTarget.style.boxShadow = `
          0 8px 32px rgba(0, 0, 0, 0.08),
          inset 0 1px 0 rgba(255, 255, 255, 0.4),
          inset 0 -1px 0 rgba(0, 0, 0, 0.02)
        `;
      }}
    >
      {/* Multi-layer depth - Apple Liquid Glass style */}
      
      {/* Top highlight layer */}
      <div 
        className="absolute inset-0 rounded-3xl pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.3) 0%, transparent 50%)',
        }}
      />
      
      {/* Subtle color vibrancy tint */}
      <div 
        className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none bg-gradient-to-br ${gradient}`}
      />
      
      {/* Icon - Glass Style from reactbits.dev */}
      <div className="relative z-10 mb-6">
        <div 
          className="relative w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0.1))',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.5)',
            boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
          }}
        >
          {/* Glass shine effect */}
          <div 
            className="absolute inset-0 opacity-50 pointer-events-none"
            style={{
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.4) 0%, transparent 50%)',
            }}
          />
          
          {/* Colored glow behind icon */}
          <div 
            className={`absolute inset-0 opacity-30 bg-gradient-to-br ${gradient} blur-sm`}
          />
          
          {/* Icon */}
          <Icon 
            className="w-8 h-8 relative z-10 transition-colors duration-500" 
            strokeWidth={2}
            style={{
              color: '#0066ff',
              filter: 'drop-shadow(0 2px 4px rgba(0, 102, 255, 0.3))',
            }}
          />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        <h3 className="text-xl font-bold text-blue-900 mb-3 font-display">
          {title}
        </h3>
        <p className="text-blue-800 leading-relaxed">
          {description}
        </p>
      </div>

      {/* Bottom accent line - appears on hover */}
      <div 
        className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${gradient} rounded-b-3xl opacity-0 group-hover:opacity-70 transition-opacity duration-500`}
        style={{
          boxShadow: `0 -2px 8px rgba(59, 130, 246, 0.3)`,
        }}
      />
    </div>
  );
}

export default Features;

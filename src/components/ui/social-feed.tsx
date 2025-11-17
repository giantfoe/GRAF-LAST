import React, { useEffect } from 'react';

const SocialFeed: React.FC = () => {
  useEffect(() => {
    // Load Juicer script
    const script = document.createElement('script');
    script.src = 'https://assets.juicer.io/embed.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup script on unmount
      const existingScript = document.querySelector('script[src="https://assets.juicer.io/embed.js"]');
      if (existingScript) {
        document.body.removeChild(existingScript);
      }
    };
  }, []);

  return (
    <section
      id="social"
      className="py-24 bg-gradient-to-br from-gray-50 to-blue-50"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4 font-display">
            Follow Our Journey
          </h2>
          <p className="text-xl text-gray-600">
            Stay connected with Grafton Water on social media
          </p>
        </div>

        {/* Juicer Embed */}
        <div className="juicer-feed" data-feed-id="graftonwater" data-per="12" data-pages="1">
          <h1 className="referral">Loading social media feed...</h1>
        </div>
      </div>
    </section>
  );
};

export { SocialFeed };
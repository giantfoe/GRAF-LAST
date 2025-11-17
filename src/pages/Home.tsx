import React from 'react';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-screen bg-gradient-to-b from-sky-400 to-sky-600 flex items-center justify-center">
        {/* Background Image Placeholder - Skyscrapers from below */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-80"
          style={{
            backgroundImage: `url('https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=tall%20modern%20skyscrapers%20viewed%20from%20below%20looking%20up%20blue%20sky%20urban%20architecture%20glass%20buildings%20perspective&image_size=landscape_16_9')`
          }}
        />
        
        {/* Navigation */}
        <nav className="absolute top-0 left-0 right-0 p-6 z-20">
          <div className="flex justify-between items-center max-w-7xl mx-auto">
            <div className="text-white font-bold text-xl">skysavvy</div>
            <div className="hidden md:flex space-x-8 text-white">
              <a href="#" className="hover:text-sky-200 transition-colors">Features</a>
              <a href="#" className="hover:text-sky-200 transition-colors">About</a>
              <a href="#" className="hover:text-sky-200 transition-colors">Contact</a>
            </div>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Precise weather,<br />
            precisely for you
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-2xl mx-auto">
            Get accurate weather forecasts tailored to your location with our advanced prediction technology
          </p>
        </div>
      </section>

      {/* Don't Guess Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-8">
            Don't guess the weather!
          </h2>
          <p className="text-lg md:text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Experience weather forecasting like never before with our precision-driven approach. 
            We combine advanced meteorological data with machine learning to deliver the most accurate predictions.
          </p>
          <div className="w-16 h-16 bg-gray-900 rounded-full mx-auto flex items-center justify-center">
            <div className="w-8 h-8 bg-white rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Feature Showcase Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Daily morning &amp; evening</h3>
                <p className="text-gray-600">outlooks</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-md">
                  <div className="w-12 h-12 bg-sky-500 rounded-lg mb-3"></div>
                  <p className="text-sm text-gray-600">Weather alerts</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-md">
                  <div className="w-12 h-12 bg-teal-500 rounded-lg mb-3"></div>
                  <p className="text-sm text-gray-600">Hourly updates</p>
                </div>
              </div>
            </div>
            
            {/* Phone Mockup */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-64 h-96 bg-gray-900 rounded-3xl p-2">
                  <div className="w-full h-full bg-white rounded-2xl overflow-hidden">
                    <div className="bg-gradient-to-b from-sky-400 to-sky-600 h-32 flex items-center justify-center">
                      <div className="text-white text-center">
                        <div className="text-2xl font-bold">22°</div>
                        <div className="text-sm">Sunny</div>
                      </div>
                    </div>
                    <div className="p-4 space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Today</span>
                        <span className="text-sm font-semibold">25° / 18°</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Tomorrow</span>
                        <span className="text-sm font-semibold">23° / 16°</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Wednesday</span>
                        <span className="text-sm font-semibold">21° / 14°</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Weather Data Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-sky-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Phone Mockup */}
            <div className="flex justify-center order-2 md:order-1">
              <div className="relative">
                <div className="w-64 h-96 bg-gray-900 rounded-3xl p-2">
                  <div className="w-full h-full bg-white rounded-2xl overflow-hidden">
                    <div className="bg-gradient-to-b from-blue-400 to-blue-600 h-40 flex items-center justify-center relative">
                      <div className="text-white text-center">
                        <div className="text-3xl font-bold">18°</div>
                        <div className="text-sm">Partly Cloudy</div>
                      </div>
                      <div className="absolute top-4 right-4 w-8 h-8 bg-white bg-opacity-20 rounded-full"></div>
                    </div>
                    <div className="p-4">
                      <div className="grid grid-cols-3 gap-2 text-center text-xs">
                        <div>
                          <div className="font-semibold">12PM</div>
                          <div className="text-gray-600">20°</div>
                        </div>
                        <div>
                          <div className="font-semibold">3PM</div>
                          <div className="text-gray-600">22°</div>
                        </div>
                        <div>
                          <div className="font-semibold">6PM</div>
                          <div className="text-gray-600">19°</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="order-1 md:order-2">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Stay prepared for upcoming weather with accurate daily weather data
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Our advanced algorithms analyze multiple data sources to provide you with the most reliable weather predictions, 
                helping you plan your day with confidence.
              </p>
              <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center">
                <div className="w-8 h-8 bg-white rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Weather Forecast in Pocket Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Weather forecast<br />
                in your pocket
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Access detailed weather information anytime, anywhere. Our mobile-optimized platform 
                ensures you have the weather data you need right at your fingertips.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-sky-500 rounded-full"></div>
                  <span className="text-gray-700">Advanced wind forecast</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-teal-500 rounded-full"></div>
                  <span className="text-gray-700">Hourly precipitation updates</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-700">UV index monitoring</span>
                </div>
              </div>
            </div>
            
            {/* Phone Mockup with Temperature */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-64 h-96 bg-gray-900 rounded-3xl p-2">
                  <div className="w-full h-full bg-white rounded-2xl overflow-hidden">
                    <div className="bg-gradient-to-b from-teal-400 to-teal-600 h-48 flex flex-col items-center justify-center">
                      <div className="text-white text-center">
                        <div className="text-6xl font-light mb-2">10°</div>
                        <div className="text-lg">Cloudy</div>
                        <div className="text-sm opacity-80">New York</div>
                      </div>
                    </div>
                    <div className="p-4 space-y-4">
                      <div className="flex justify-between items-center py-2 border-b border-gray-100">
                        <span className="text-sm text-gray-600">Feels like</span>
                        <span className="text-sm font-semibold">8°</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-gray-100">
                        <span className="text-sm text-gray-600">Humidity</span>
                        <span className="text-sm font-semibold">65%</span>
                      </div>
                      <div className="flex justify-between items-center py-2">
                        <span className="text-sm text-gray-600">Wind</span>
                        <span className="text-sm font-semibold">12 km/h</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Know More About Skysavvy Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-8">
            Know more<br />
            about skysavvy.
          </h2>
          <p className="text-lg md:text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Discover how our innovative weather technology is revolutionizing the way people 
            interact with weather data. Join thousands of users who trust skysavvy for their daily weather needs.
          </p>
          <div className="w-16 h-16 bg-gray-900 rounded-full mx-auto flex items-center justify-center">
            <div className="w-8 h-8 bg-white rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <div className="text-2xl font-bold mb-4">skysavvy</div>
          <p className="text-gray-400 mb-8">Precise weather, precisely for you</p>
          <div className="flex justify-center space-x-8 text-sm">
            <a href="#" className="hover:text-sky-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-sky-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-sky-400 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
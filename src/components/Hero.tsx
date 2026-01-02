import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-[80vh] bg-gray-100 overflow-hidden">
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover"
          src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop"
          alt="Minimalist fashion"
        />
        <div className="absolute inset-0 bg-black/20"></div>
      </div>
      <div className="relative max-w-7xl mx-auto h-full flex items-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <h1 className="text-5xl font-light tracking-tight text-white sm:text-6xl lg:text-7xl">
            Simplicity is <br />
            <span className="font-semibold">the ultimate sophisitication.</span>
          </h1>
          <p className="mt-6 text-lg text-gray-200 max-w-lg font-light">
            Essential wear for the modern minimalist. Refined aesthetics met with uncompromising quality.
          </p>
          <div className="mt-10 flex space-x-4">
            <a
              href="#products"
              className="inline-flex items-center justify-center px-8 py-3 border border-white bg-white text-black text-sm uppercase tracking-widest font-medium hover:bg-transparent hover:text-white transition-all duration-300"
            >
              Shop Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
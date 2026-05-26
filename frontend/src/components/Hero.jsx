import { useEffect, useState } from "react";
import { assets } from "../assets/assets";

function Hero() {
  const images = [
    assets.heroimage1,
    assets.heroimage2,
    assets.heroimage3,
    assets.heroimage4
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative w-full h-[600px] md:h-[800px] overflow-hidden rounded-[3rem] shadow-2xl group transition-all duration-1000 bg-black">
      
      {/* Background Images Cycling */}
      {images.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-[1500ms] ease-[cubic-bezier(0.4, 0, 0.2, 1)] ${
            index === currentIndex ? "opacity-100 scale-105" : "opacity-0 scale-100"
          }`}
        >
          <div
            className="absolute inset-0 bg-center bg-cover bg-no-repeat transition-transform duration-[8000ms]"
            style={{ backgroundImage: `url(${img})` }}
          >
            {/* Cleaner Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-transparent" />
          </div>
        </div>
      ))}

      {/* Single Static Content Overlay */}
      <div className="absolute inset-0 flex flex-col justify-center px-10 md:px-24 max-w-6xl z-10">
        <div className="animate-in fade-in slide-in-from-left-8 duration-1000 ease-out">
          {/* Floating Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-xl border border-white/20 px-4 py-2 rounded-full mb-8 animate-bounce-slow">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
            <span className="text-white/80 text-xs font-bold uppercase tracking-widest">New Season 2026</span>
          </div>

          <h1 className="text-6xl md:text-[10rem] font-black text-white mb-6 tracking-tighter leading-[0.8] drop-shadow-2xl">
            E-suuq <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-white to-indigo-400 bg-[length:200%_auto] animate-gradient-text">
              Modest
            </span>
          </h1>

          <p className="text-lg md:text-2xl text-gray-300 mb-12 max-w-2xl font-medium leading-relaxed opacity-90 backdrop-blur-[2px] rounded-lg">
            Experience the intersection of tradition and high fashion. 
            Our premium Abayas are crafted with the finest silks and intricate details for the modern woman.
          </p>

          <div className="flex flex-wrap gap-6 items-center">
            <button className="relative group overflow-hidden bg-white text-black px-12 py-5 rounded-full font-black text-xl transition-all duration-500 hover:pr-16 shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:shadow-indigo-500/40">
              <span className="relative z-10">Shop Collection</span>
              <div className="absolute right-[-20px] top-1/2 -translate-y-1/2 group-hover:right-6 transition-all duration-500 opacity-0 group-hover:opacity-100">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </button>
            
            <button className="bg-white/5 backdrop-blur-2xl border-2 border-white/10 text-white hover:bg-white/10 px-12 py-5 rounded-full font-bold text-lg transition-all duration-300 hover:border-white/40">
              View Catalog
            </button>
          </div>
        </div>
      </div>

      {/* Modern Progress Indicators */}
      <div className="absolute bottom-12 right-12 flex flex-col gap-4 z-20">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className="group flex items-center gap-4 focus:outline-none"
          >
            <span className={`text-xs font-black transition-all duration-500 ${
              index === currentIndex ? "text-white translate-x-0" : "text-white/20 -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0"
            }`}>
              0{index + 1}
            </span>
            <div className={`transition-all duration-500 rounded-full w-1 ${
              index === currentIndex ? "h-12 bg-indigo-500" : "h-6 bg-white/20 group-hover:bg-white/40"
            }`} />
          </button>
        ))}
      </div>

      {/* Interactive Side Elements */}
      <div className="absolute left-[-120px] top-1/2 -translate-y-1/2 rotate-90 text-white/5 text-6xl font-black tracking-[2em] select-none pointer-events-none hidden xl:block uppercase">
        E-suuq
      </div>

      {/* Mouse Follow Glow (CSS handled) */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,rgba(79,70,229,0.1),transparent_50%)]" />
    </div>
  );
}

export default Hero;






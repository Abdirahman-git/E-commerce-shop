import React from "react";
import Header from "../components/Header";
import { FiTarget, FiHeart, FiShield, FiStar } from "react-icons/fi";
import { assets } from "../assets/assets";

const About = () => {
  const values = [
    {
      icon: <FiTarget className="w-8 h-8" />,
      title: "Our Mission",
      description: "To empower women through elegant, modest fashion that never compromises on style or quality."
    },
    {
      icon: <FiHeart className="w-8 h-8" />,
      title: "Our Passion",
      description: "Crafting each piece with love, attention to detail, and the finest fabrics available in the market."
    },
    {
      icon: <FiShield className="w-8 h-8" />,
      title: "Quality First",
      description: "Rigorous quality checks ensure that every Abaya we deliver meets our premium standards."
    },
    {
      icon: <FiStar className="w-8 h-8" />,
      title: "Customer Style",
      description: "We don't just sell clothes; we help you find your unique style statement."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[10000ms] hover:scale-110"
          style={{ backgroundImage: `url(${assets.heroimage1})` }}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <span className="text-indigo-400 font-bold tracking-[0.4em] uppercase text-sm mb-4 block">Our Story</span>
          <h1 className="text-5xl md:text-8xl font-black text-white mb-6 tracking-tighter leading-tight">
            Crafting Elegance <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-white">
              Since 2020
            </span>
          </h1>
          <p className="text-xl text-gray-300 font-medium max-w-2xl mx-auto leading-relaxed">
            E-suuq was born from a desire to redefine modest fashion, 
            blending traditional grace with contemporary luxury.
          </p>
        </div>
      </section>

      {/* Content Section 1: The Journey */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight">
              The Journey of <span className="text-indigo-600">E-suuq</span>
            </h2>
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed font-medium">
              <p>
                Started in the heart of Mogadishu, E-suuq began as a small boutique with a big dream: 
                to create the world's most beautiful Abayas. We believed that modesty and fashion 
                could exist in perfect harmony.
              </p>
              <p>
                Over the years, we've traveled the globe to source the finest Nida, Silk, and Chiffon, 
                partnering with master tailors who understand that every stitch tells a story of 
                sophistication and respect.
              </p>
              <p>
                Today, E-suuq is more than a brand; it's a community of women who value 
                quality, authenticity, and the timeless beauty of modest wear.
              </p>
            </div>
            <button className="bg-indigo-600 text-white px-10 py-4 rounded-full font-bold hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-500/30">
              Join Our Community
            </button>
          </div>
          
          <div className="relative">
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl relative group bg-indigo-50">
              <img 
                src={assets.heroimage2} 
                alt="Production" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-indigo-600/10 group-hover:bg-transparent transition-colors duration-500" />
            </div>
            {/* Floating Stats */}
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 hidden md:block animate-bounce-slow">
              <p className="text-4xl font-black text-indigo-600">10k+</p>
              <p className="text-gray-500 font-bold uppercase tracking-widest text-xs mt-1">Happy Customers</p>
            </div>
          </div>
        </div>
      </section>


      {/* Values Grid */}
      <section className="bg-slate-50 py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4">Our Core Values</h2>
            <div className="w-24 h-1.5 bg-indigo-600 mx-auto rounded-full" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={index} 
                className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-500">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 font-medium leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 text-center">
        <div className="max-w-4xl mx-auto bg-indigo-900 rounded-[3rem] p-12 md:p-20 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-400/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 relative z-10">
            Ready to find your <br /> perfect Abaya?
          </h2>
          <p className="text-indigo-100 text-lg mb-10 relative z-10 max-w-xl mx-auto">
            Browse our curated collections and experience the beauty of modest fashion like never before.
          </p>
          <button 
            onClick={() => window.location.href = '/products'}
            className="bg-white text-indigo-900 px-12 py-5 rounded-full font-black text-xl hover:bg-indigo-50 transition-all relative z-10 shadow-lg"
          >
            Start Shopping
          </button>
        </div>
      </section>

      {/* Footer-like space */}
      <footer className="py-12 border-t border-gray-100 text-center text-gray-400 font-medium">
        <p>© 2026 E-suuq Modest Fashion. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default About;

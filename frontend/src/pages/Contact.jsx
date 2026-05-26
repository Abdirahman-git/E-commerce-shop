import React from "react";
import Header from "../components/Header";
import { FiMail, FiPhone, FiMapPin, FiMessageCircle, FiClock } from "react-icons/fi";

function Contact() {
  const contactInfo = [
    {
      icon: <FiMail className="w-6 h-6" />,
      title: "Email Us",
      value: "info@e-suuq.so",
      desc: "Our team will reply within 24 hours."
    },
    {
      icon: <FiPhone className="w-6 h-6" />,
      title: "Call Us",
      value: "+252 61 XXX XXXX",
      desc: "Mon-Fri from 8am to 6pm."
    },
    {
      icon: <FiMapPin className="w-6 h-6" />,
      title: "Visit Us",
      value: "Mogadishu, Somalia",
      desc: "Stop by our flagship store."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <span className="text-indigo-600 font-bold uppercase tracking-widest text-sm">Contact Us</span>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mt-2 tracking-tight">Get in touch with us</h1>
          <p className="text-slate-500 mt-4 text-lg max-w-2xl mx-auto">
            Have a question or feedback? We'd love to hear from you. 
            Reach out through the form or via our contact details.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Side: Contact Details */}
          <div className="lg:col-span-1 space-y-6">
            {contactInfo.map((item, index) => (
              <div key={index} className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 flex items-start gap-6 hover:shadow-md transition-all duration-300">
                <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg mb-1">{item.title}</h3>
                  <p className="font-black text-indigo-600 mb-1">{item.value}</p>
                  <p className="text-slate-500 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}

            <div className="bg-indigo-600 p-8 rounded-[2rem] text-white relative overflow-hidden">
               <FiMessageCircle className="absolute right-[-20px] bottom-[-20px] w-40 h-40 opacity-10 rotate-12" />
               <h3 className="text-2xl font-bold mb-2">Live Support</h3>
               <p className="text-indigo-100 mb-6">Need immediate help? Our support team is online and ready to assist you.</p>
               <button className="bg-white text-indigo-600 px-8 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-colors">
                 Start Chat
               </button>
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="lg:col-span-2 bg-white p-8 md:p-12 rounded-[3rem] shadow-sm border border-slate-100">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-2">Full Name</label>
                  <input 
                    type="text" 
                    className="w-full px-6 py-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none"
                    placeholder="Enter your name" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-2">Email Address</label>
                  <input 
                    type="email" 
                    className="w-full px-6 py-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none"
                    placeholder="your@email.com" 
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-2">Subject</label>
                <input 
                  type="text" 
                  className="w-full px-6 py-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none"
                  placeholder="How can we help?" 
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-2">Your Message</label>
                <textarea 
                  rows="6" 
                  className="w-full px-6 py-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none resize-none"
                  placeholder="Describe your request in detail..."
                ></textarea>
              </div>

              <button className="w-full bg-indigo-600 hover:bg-black text-white font-black py-5 rounded-2xl transition-all duration-300 shadow-lg shadow-indigo-100 hover:shadow-black/20 text-lg uppercase tracking-widest">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;


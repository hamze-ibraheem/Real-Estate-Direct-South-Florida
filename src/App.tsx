/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Star, MapPin, Phone, Mail, Languages, Home, Key, 
  Award, TrendingUp, Users, CheckCircle, ChevronDown, 
  Menu, X, Building 
} from 'lucide-react';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const submitForm = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your interest! A representative will contact you shortly.');
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] font-sans text-[#1a1a1a]">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-[#0D5C6B] border-b-[4px] border-[#C9922A] shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-[70px]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#C9922A] rounded flex items-center justify-center font-bold text-white text-xl">RE</div>
              <div className="leading-[1.1]">
                <h1 className="font-bold text-[18px] tracking-[0.5px] text-white">
                  REAL ESTATE DIRECT
                </h1>
                <p className="text-[11px] tracking-[1px] uppercase text-white/70 font-semibold">Of South Florida Inc.</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-white hover:text-white/80 font-medium transition-colors text-[13px]">Services</a>
              <a href="#about" className="text-white hover:text-white/80 font-medium transition-colors text-[13px]">About Idania</a>
              <a href="#testimonials" className="text-white hover:text-white/80 font-medium transition-colors text-[13px]">Reviews</a>
              <div className="flex items-center gap-2 text-white">
                <Languages className="h-4 w-4" />
                <span className="text-[13px] font-medium">EN / ES</span>
              </div>
              <a href="#contact" className="bg-[#C9922A] text-white px-[20px] py-[10px] rounded-[4px] font-semibold hover:bg-[#b07f23] transition-colors text-[13px]">
                Consultation
              </a>
            </div>

            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-white hover:text-white/80 focus:outline-none"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-[#0D5C6B] border-b-[4px] border-[#C9922A] px-4 pt-2 pb-4 space-y-1 text-white">
            <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium hover:bg-white/10 rounded-md">Services</a>
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium hover:bg-white/10 rounded-md">About Idania</a>
            <a href="#testimonials" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium hover:bg-white/10 rounded-md">Reviews</a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="block mt-4 text-center bg-[#C9922A] text-white px-6 py-3 rounded-[4px] font-medium hover:bg-[#b07f23] transition-colors">Free Consultation</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-28 lg:pt-32 lg:pb-40 overflow-hidden bg-[#FDFCFB]">
        {/* Big beautiful background image regarding the business title */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img 
            src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1920&q=80" 
            alt="Stunning modern South Florida luxury estate waterfront sunset villa" 
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          {/* Soft, warm gradient overlay to guarantee perfect text contrast and readability while keeping the villa image highly visible */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#FDFCFB]/90 via-[#FDFCFB]/65 to-transparent md:from-[#FDFCFB]/80 md:via-[#FDFCFB]/45 md:to-transparent"></div>
          <div className="absolute inset-0 bg-[#0D5C6B]/5 mix-blend-multiply"></div>
        </div>
        
        {/* Abstract shape for subtle Florida vibe */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-[#0D5C6B]/5 rounded-full blur-3xl z-0 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[400px] h-[400px] bg-[#C9922A]/10 rounded-full blur-3xl z-0"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            
            {/* Hero Text */}
            <div className="max-w-xl">
              <span className="text-[#C9922A] font-bold uppercase tracking-[2px] text-[12px] block mb-2">5.0 Star Rated Brokerage</span>
              <h1 className="text-4xl md:text-[44px] font-serif font-normal text-[#0D5C6B] leading-[1.1] my-3">
                Your Trusted South Florida Real Estate Expert
              </h1>
              <p className="text-[18px] text-[#555] mb-6 leading-[1.5]">
                Buying or selling shouldn't be stressful. Led by <strong>Idania Brizuela</strong>, we make complex transactions feel simple with expert local knowledge, bilingual service, and unwavering personal guidance.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mt-6">
                <div className="flex items-center gap-2 text-[14px] font-bold text-[#444] tracking-wide">
                  <CheckCircle className="h-5 w-5 text-[#0D5C6B]" />
                  <span>Serving Buyers & Sellers</span>
                </div>
                <div className="flex items-center gap-2 text-[14px] font-bold text-[#444] tracking-wide">
                  <CheckCircle className="h-5 w-5 text-[#0D5C6B]" />
                  <span>Miami Airport Area & Beyond</span>
                </div>
              </div>
            </div>

            {/* Hero Form */}
            <div id="contact" className="bg-white p-[24px] rounded-[8px] border border-[#e0e0e0] shadow-[0_10px_30px_rgba(0,0,0,0.05)] lg:ml-auto w-full max-w-[500px]">
              
              <h3 className="m-0 font-serif text-[#0D5C6B] mb-[20px] text-[24px]">Free Property Consultation</h3>
              <p className="text-[13px] text-[#888] mb-6">Let's discuss your real estate goals today.</p>
              
              <form onSubmit={submitForm} className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
                <div className="flex flex-col gap-[6px]">
                  <label htmlFor="name" className="text-[11px] font-bold text-[#888]">FULL NAME</label>
                  <input type="text" id="name" required className="p-[10px] border border-[#ddd] rounded-[4px] focus:outline-none focus:border-[#C9922A]" placeholder="John Doe" />
                </div>
                
                <div className="flex flex-col gap-[6px]">
                  <label htmlFor="phone" className="text-[11px] font-bold text-[#888]">PHONE</label>
                  <input type="tel" id="phone" required className="p-[10px] border border-[#ddd] rounded-[4px] focus:outline-none focus:border-[#C9922A]" placeholder="(305) 555-0123" />
                </div>
                
                <div className="flex flex-col gap-[6px] md:col-span-2">
                  <label htmlFor="email" className="text-[11px] font-bold text-[#888]">EMAIL</label>
                  <input type="email" id="email" required className="p-[10px] border border-[#ddd] rounded-[4px] focus:outline-none focus:border-[#C9922A]" placeholder="john@example.com" />
                </div>
                
                <div className="flex flex-col gap-[6px] md:col-span-2">
                  <label htmlFor="intent" className="text-[11px] font-bold text-[#888]">I WANT TO...</label>
                  <div className="relative">
                    <select id="intent" required defaultValue="" className="w-full p-[10px] border border-[#ddd] rounded-[4px] focus:outline-none focus:border-[#C9922A] appearance-none bg-white">
                      <option value="" disabled>Select an option</option>
                      <option value="buy">Buy a Home</option>
                      <option value="sell">Sell My Home</option>
                      <option value="both">Both / Investment</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#888] pointer-events-none" />
                  </div>
                </div>

                <div className="md:col-span-2 mt-[4px]">
                  <button type="submit" className="w-full bg-[#0D5C6B] text-white p-[14px] border-none rounded-[4px] font-bold uppercase tracking-[1px] cursor-pointer hover:bg-[#0a4b57] transition-colors">
                    Get Started
                  </button>
                  <p className="text-[11px] text-center text-[#888] mt-4 font-bold uppercase tracking-wide">We respect your privacy. Hablamos Español.</p>
                </div>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-[#0D5C6B] py-8 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center divide-x divide-white/10 lg:divide-x-0">
            <div className="flex flex-col items-center justify-center p-2">
              <div className="flex text-[#C9922A] mb-2">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
              </div>
              <span className="font-semibold lg:text-lg">Perfect 5.0 Rating</span>
              <span className="text-xs text-white/70">11 Verified Google Reviews</span>
            </div>
            <div className="flex flex-col items-center justify-center p-2">
              <Award className="h-8 w-8 text-[#C9922A] mb-2" />
              <span className="font-semibold lg:text-lg">Licensed Florida Broker</span>
              <span className="text-xs text-white/70">Expert Representation</span>
            </div>
            <div className="flex flex-col items-center justify-center p-2">
              <Languages className="h-8 w-8 text-[#C9922A] mb-2" />
              <span className="font-semibold lg:text-lg">Bilingual Service</span>
              <span className="text-xs text-white/70">English & Spanish</span>
            </div>
            <div className="flex flex-col items-center justify-center p-2">
              <MapPin className="h-8 w-8 text-[#C9922A] mb-2" />
              <span className="font-semibold lg:text-lg">South Florida Area</span>
              <span className="text-xs text-white/70">Miami & Surrounds</span>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Idania */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="absolute inset-0 bg-[#0D5C6B]/5 rounded-2xl transform -rotate-3 scale-[1.02]"></div>
              <div className="relative aspect-[4/5] bg-[#f0f4f5] rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-[#e0e0e0]">
                {/* Stunning luxury real estate image matching the premium business title */}
                <img 
                  src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80" 
                  alt="Stunning luxury South Florida property representation" 
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Badge Overlay */}
              <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-xl border border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 bg-[#C9922A]/10 rounded-full flex items-center justify-center">
                    <Star className="h-6 w-6 text-[#C9922A] fill-current" />
                  </div>
                  <div>
                    <p className="text-xl font-bold text-slate-900">100%</p>
                    <p className="text-xs font-semibold text-gray-500 uppercase">Client Recommendation</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <h2 className="text-[12px] font-bold tracking-[2px] text-[#C9922A] uppercase mb-[12px]">About the Broker</h2>
              <h3 className="text-3xl md:text-[44px] font-serif font-normal text-[#0D5C6B] leading-[1.1] mb-6">Meet Idania Brizuela. <br/><span className="text-[#C9922A]">She makes it simple.</span></h3>
              
              <div className="space-y-5 text-[#555] text-[18px] leading-[1.5]">
                <p>
                  For many, real estate feels complicated and intimidating. Idania's mission is exactly the opposite: to bring peace, clarity, and confidence to every single transaction.
                </p>
                <p>
                  As a leading broker in the Miami Airport area and greater South Florida, Idania has built her reputation not on flashy sales tactics, but on unwavering personal attention. From first-time homebuyers to seasoned investors, her clients know they are never left in the dark.
                </p>
                <p>
                  Her dedication speaks for itself through a perfect 5.0 Google rating. Many clients return for multiple transactions—some completing over five deals with her guidance. Whether negotiating the best purchase price or selling a home in under 30 days, Idania handles every detail with warmth, professionalism, and bilingual fluency.
                </p>
              </div>
              
              <div className="mt-10">
                <h4 className="font-serif italic text-[20px] text-[#444] border-l-[4px] border-[#C9922A] pl-4">
                  "I was stressed about the process until I met Idania. She explained everything clearly and gave me total peace of mind."
                </h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="services" className="py-24 bg-[#FDFCFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-[44px] font-serif font-normal text-[#0D5C6B] leading-[1.1] mb-4">How We Work Together</h2>
            <p className="text-[18px] text-[#555] max-w-2xl mx-auto leading-[1.5]">Clear, guided processes whether you are looking to purchase your dream home or sell your current property for top dollar.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
            {/* Selling Track */}
            <div className="bg-white rounded-[8px] p-8 lg:p-12 border border-[#e0e0e0] shadow-[0_10px_30px_rgba(0,0,0,0.05)] relative overflow-hidden transition-all hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#0D5C6B]/5 rounded-bl-full -z-10"></div>
              <Home className="h-10 w-10 text-[#0D5C6B] mb-6" />
              <h3 className="text-[24px] font-serif font-normal text-[#0D5C6B] mb-8 border-b border-[#e0e0e0] pb-4">Selling Your Home</h3>
              
              <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-[#0D5C6B]/20 before:to-transparent">
                <div className="relative flex items-start gap-6">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#0D5C6B] text-white flex items-center justify-center font-bold relative z-10 shadow-sm border-4 border-white">1</div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2">Free Valuation</h4>
                    <p className="text-gray-600">We analyze South Florida market data to price your home perfectly for a swift, profitable sale.</p>
                  </div>
                </div>
                <div className="relative flex items-start gap-6">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#0D5C6B] text-white flex items-center justify-center font-bold relative z-10 shadow-sm border-4 border-white">2</div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2">List & Market</h4>
                    <p className="text-gray-600">Professional exposure across key networks to attract serious buyers quickly.</p>
                  </div>
                </div>
                <div className="relative flex items-start gap-6">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#0D5C6B] text-white flex items-center justify-center font-bold relative z-10 shadow-sm border-4 border-white">3</div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2">Close with Confidence</h4>
                    <p className="text-gray-600">We handle negotiations and complex paperwork. One client recently sold their home in under 30 days!</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Buying Track */}
            <div className="bg-white rounded-[8px] p-8 lg:p-12 border border-[#e0e0e0] shadow-[0_10px_30px_rgba(0,0,0,0.05)] relative overflow-hidden transition-all hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#C9922A]/10 rounded-bl-full -z-10"></div>
              <Key className="h-10 w-10 text-[#C9922A] mb-6" />
              <h3 className="text-[24px] font-serif font-normal text-[#0D5C6B] mb-8 border-b border-[#e0e0e0] pb-4">Buying a Home</h3>
              
              <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-[#C9922A]/30 before:to-transparent">
                <div className="relative flex items-start gap-6">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#C9922A] text-white flex items-center justify-center font-bold relative z-10 shadow-sm border-4 border-white">1</div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2">Tell Us Your Vision</h4>
                    <p className="text-gray-600">We listen to your needs, budget, and preferred areas to create a targeted search profile.</p>
                  </div>
                </div>
                <div className="relative flex items-start gap-6">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#C9922A] text-white flex items-center justify-center font-bold relative z-10 shadow-sm border-4 border-white">2</div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2">Tour Properties</h4>
                    <p className="text-gray-600">We guide you through the best properties, highlighting details others might miss and finding excellent prices.</p>
                  </div>
                </div>
                <div className="relative flex items-start gap-6">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#C9922A] text-white flex items-center justify-center font-bold relative z-10 shadow-sm border-4 border-white">3</div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2">Move Into Your Dream Home</h4>
                    <p className="text-gray-600">We guide you step-by-step through closing, explaining everything so you feel totally secure.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-[44px] font-serif font-normal text-[#0D5C6B] leading-[1.1] mb-4">The Real Estate Direct Advantage</h2>
            <p className="text-[18px] text-[#555] max-w-2xl mx-auto leading-[1.5]">Why clients choose Idania and return time and time again.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-[24px] rounded-[8px] border border-[#e0e0e0] bg-[#f0f4f5] transition-all group hover:shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.05)] mb-6 group-hover:scale-110 transition-transform">
                <Users className="h-6 w-6 text-[#0D5C6B]" />
              </div>
              <h4 className="text-[20px] font-bold text-[#1a1a1a] mb-3">Personalized Guidance</h4>
              <p className="text-[16px] text-[#555]">We don't pass you off to assistants. Idania answers your questions and never leaves you in the dark.</p>
            </div>
            
            <div className="p-[24px] rounded-[8px] border border-[#e0e0e0] bg-[#f0f4f5] transition-all group hover:shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.05)] mb-6 group-hover:scale-110 transition-transform">
                <Languages className="h-6 w-6 text-[#0D5C6B]" />
              </div>
              <h4 className="text-[20px] font-bold text-[#1a1a1a] mb-3">Fluent Bilingual Service</h4>
              <p className="text-[16px] text-[#555]">Fully capable of handling complex negotiations and document explanations in both English and Spanish.</p>
            </div>

            <div className="p-[24px] rounded-[8px] border border-[#e0e0e0] bg-[#f0f4f5] transition-all group hover:shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.05)] mb-6 group-hover:scale-110 transition-transform">
                <TrendingUp className="h-6 w-6 text-[#0D5C6B]" />
              </div>
              <h4 className="text-[20px] font-bold text-[#1a1a1a] mb-3">Proven Results</h4>
              <p className="text-[16px] text-[#555]">From finding excellent buyer prices to selling homes in under 30 days, we deliver concrete outcomes.</p>
            </div>

            <div className="p-[24px] rounded-[8px] border border-[#e0e0e0] bg-[#f0f4f5] transition-all group hover:shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.05)] mb-6 group-hover:scale-110 transition-transform">
                <CheckCircle className="h-6 w-6 text-[#0D5C6B]" />
              </div>
              <h4 className="text-[20px] font-bold text-[#1a1a1a] mb-3">Buyers & Sellers</h4>
              <p className="text-[16px] text-[#555]">Many clients hire us to sell their current property and immediately buy their next dream home with seamless timing.</p>
            </div>

            <div className="p-[24px] rounded-[8px] border border-[#e0e0e0] bg-[#f0f4f5] transition-all group hover:shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.05)] mb-6 group-hover:scale-110 transition-transform">
                <MapPin className="h-6 w-6 text-[#0D5C6B]" />
              </div>
              <h4 className="text-[20px] font-bold text-[#1a1a1a] mb-3">Local Expertise</h4>
              <p className="text-[16px] text-[#555]">Deep, specialized knowledge of Miami, the Miami Airport area, and surrounding South Florida neighborhoods.</p>
            </div>

            <div className="p-[24px] rounded-[8px] border border-[#e0e0e0] bg-[#f0f4f5] transition-all group hover:shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.05)] mb-6 group-hover:scale-110 transition-transform">
                <Award className="h-6 w-6 text-[#0D5C6B]" />
              </div>
              <h4 className="text-[20px] font-bold text-[#1a1a1a] mb-3">Trusted by Repeat Clients</h4>
              <p className="text-[16px] text-[#555]">Investors and families alike trust us enough to complete multiple properties—one reviewer celebrated over five successful deals with us.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-[#FDFCFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-[44px] font-serif font-normal text-[#0D5C6B] mb-4">Don't Just Take Our Word For It</h2>
            <p className="text-[18px] text-[#555] max-w-2xl mx-auto leading-[1.5]">Read what real clients experienced working with Idania.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white border-l-[4px] border-[#C9922A] p-[24px] rounded-r-[8px] shadow-[0_4px_12px_rgba(0,0,0,0.03)] flex flex-col justify-center">
              <div className="flex text-[#C9922A] mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="italic text-[#444] text-[15px] mb-6 leading-[1.5]">
                "We sold our old home with Idania and immediately hired her again to purchase our new property. The whole process felt seamless. Highly recommended 100%!"
              </p>
              <div className="font-bold text-[#0D5C6B] text-[14px]">— Guanabana</div>
            </div>

            <div className="bg-white border-l-[4px] border-[#C9922A] p-[24px] rounded-r-[8px] shadow-[0_4px_12px_rgba(0,0,0,0.03)] flex flex-col justify-center">
              <div className="flex text-[#C9922A] mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="italic text-[#444] text-[15px] mb-6 leading-[1.5]">
                "Buying a house seemed so long and complicated until we met Idania. She explained everything clearly. We felt total peace and confidence with her."
              </p>
              <div className="font-bold text-[#0D5C6B] text-[14px]">— Mara M.</div>
            </div>

            <div className="bg-white border-l-[4px] border-[#C9922A] p-[24px] rounded-r-[8px] shadow-[0_4px_12px_rgba(0,0,0,0.03)] flex flex-col justify-center">
              <div className="flex text-[#C9922A] mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="italic text-[#444] text-[15px] mb-6 leading-[1.5]">
                "I've completed more than five transactions with Idania over the years. Every single one has been excellent. She is the professional you want on your side."
              </p>
              <div className="font-bold text-[#0D5C6B] text-[14px]">— Junior S.</div>
            </div>

            <div className="bg-white border-l-[4px] border-[#C9922A] p-[24px] rounded-r-[8px] shadow-[0_4px_12px_rgba(0,0,0,0.03)] flex flex-col justify-center">
              <div className="flex text-[#C9922A] mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="italic text-[#444] text-[15px] mb-6 leading-[1.5]">
                "Definitely the best realtor in the Miami Airport area. Her professional experience shines through. She helped us find exactly what we needed."
              </p>
              <div className="font-bold text-[#0D5C6B] text-[14px]">— Yicel F.</div>
            </div>

            <div className="bg-white border-l-[4px] border-[#C9922A] p-[24px] rounded-r-[8px] shadow-[0_4px_12px_rgba(0,0,0,0.03)] flex flex-col justify-center">
              <div className="flex text-[#C9922A] mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="italic text-[#444] text-[15px] mb-6 leading-[1.5]">
                "Extremely professional. Idania managed to sell our home in under 30 days! Outstanding service from start to finish."
              </p>
              <div className="font-bold text-[#0D5C6B] text-[14px]">— Frankie</div>
            </div>
            
            <div className="bg-[#0D5C6B] p-[24px] rounded-[8px] border-b-[4px] border-[#C9922A] flex flex-col items-center justify-center text-center shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
              <div className="text-[44px] font-serif font-normal text-[#C9922A] mb-2 leading-[1.1]">5.0</div>
              <div className="flex text-[#C9922A] mb-2">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
              </div>
              <p className="text-white font-medium">Perfect rating on Google Reviews</p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-[30px] bg-[#f0f4f5] border-b border-[#e0e0e0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-16 text-center">
            <h3 className="text-[20px] font-serif text-[#0D5C6B]">Areas We Serve:</h3>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="flex items-center gap-2 bg-white px-[16px] py-[8px] rounded-[4px] text-[14px] font-bold text-[#555] border border-[#e0e0e0] shadow-[0_4px_12px_rgba(0,0,0,0.03)]"><MapPin className="h-4 w-4 text-[#0D5C6B]" /> Miami Airport Area</span>
              <span className="flex items-center gap-2 bg-white px-[16px] py-[8px] rounded-[4px] text-[14px] font-bold text-[#555] border border-[#e0e0e0] shadow-[0_4px_12px_rgba(0,0,0,0.03)]"><MapPin className="h-4 w-4 text-[#0D5C6B]" /> Greater Miami</span>
              <span className="flex items-center gap-2 bg-white px-[16px] py-[8px] rounded-[4px] text-[14px] font-bold text-[#555] border border-[#e0e0e0] shadow-[0_4px_12px_rgba(0,0,0,0.03)]"><MapPin className="h-4 w-4 text-[#0D5C6B]" /> South Florida Region</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-[#FDFCFB]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-[44px] font-serif font-normal text-[#0D5C6B] mb-4">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "Do you work with first-time buyers?",
                a: "Absolutely! We specialize in guiding first-time buyers through the process, making it simple to understand and ensuring you feel comfortable and secure every step of the way."
              },
              {
                q: "Can you help me sell quickly?",
                a: "Yes. With proper valuation and aggressive marketing strategies, we've helped clients sell their homes in under 30 days while still securing top market value."
              },
              {
                q: "Do you speak Spanish?",
                a: "Yes, Idania and her team are fully bilingual in English and Spanish. We are very comfortable handling complex negotiations and explaining documents in whichever language you prefer."
              },
              {
                q: "Do you work with investors?",
                a: "Yes, many of our clients are investors who return for multiple properties over the years due to our dedication, market insights, and reliability."
              },
              {
                q: "What areas do you serve?",
                a: "We proudly serve the entire South Florida region, with a particular specialization and deep local expertise in the Miami Airport area."
              }
            ].map((faq, index) => (
              <div key={index} className="border border-[#e0e0e0] rounded-[8px] overflow-hidden bg-[#f0f4f5]">
                <button 
                  onClick={() => toggleFaq(index)}
                  className="w-full px-[24px] py-[16px] flex justify-between items-center bg-white hover:bg-[#f0f4f5]/50 transition-colors focus:outline-none"
                >
                  <span className="font-bold text-[#1a1a1a] text-left text-[16px]">{faq.q}</span>
                  <ChevronDown className={`h-5 w-5 text-[#888] transition-transform ${activeFaq === index ? 'rotate-180' : ''}`} />
                </button>
                {activeFaq === index && (
                  <div className="px-[24px] py-[16px] text-gray-600 bg-[#f0f4f5] border-t border-[#e0e0e0] text-[15px] leading-[1.6]">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Second CTA */}
      <section className="relative py-24 bg-[#0D5C6B] overflow-hidden border-t-[4px] border-[#C9922A]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-[44px] font-serif font-normal text-white mb-6">Ready to Buy or Sell in South Florida?</h2>
          <p className="text-[18px] text-white/80 mb-10 max-w-2xl mx-auto leading-[1.5]">Let's talk. Experience the peace of mind that comes with hiring a trusted, top-rated professional.</p>
          <a href="#contact" className="inline-block bg-[#C9922A] text-white px-[30px] py-[15px] rounded-[4px] font-bold text-[16px] uppercase tracking-[1px] hover:bg-[#b07f23] transition-colors">
            Request a Free Consultation
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-[#eee] py-[20px] px-4 sm:px-6 lg:px-[40px] text-[12px] text-[#888] flex flex-col md:flex-row justify-between items-center gap-4 shrink-0">
        <div className="text-center md:text-left">&copy; {new Date().getFullYear()} Real Estate Direct of South Florida Inc. | Licensed Real Estate Broker</div>
        <div className="flex flex-wrap justify-center gap-[20px]">
          <span>Miami Airport Area</span>
          <span>Coral Gables</span>
          <span>Hialeah</span>
          <span>Doral</span>
          <span>South Miami</span>
        </div>
        <div className="text-[#0D5C6B] font-bold text-center md:text-right">Expert Advice. Personal Service.</div>
      </footer>

      {/* Floating Action Button */}
      <a 
        href="https://auroraadv.co/?tab=wizard" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#C9922A] text-white rounded-full w-24 h-24 flex items-center justify-center text-center p-3 font-bold text-[13px] shadow-[0_10px_25px_rgba(201,146,42,0.4)] hover:bg-[#b07f23] hover:scale-105 transition-all duration-300 leading-tight"
      >
        Get this website for only $999
      </a>
    </div>
  );
}

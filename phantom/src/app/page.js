"use client";
import { useState } from 'react';

export default function Home() {
  // Am păstrat doar ce ține de pagina principală, fără dashboard-ul de regulament
  return (
    <main className="relative bg-[#050505] text-white min-h-screen">
      
      {/* --- HERO SECTION WITH OVERLAY --- */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Layer */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/80 to-[#050505] z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=2070" 
            className="w-full h-full object-cover opacity-30 grayscale" 
            alt="BG"
          />
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 pointer-events-none z-10">
          {[...Array(25)].map((_, i) => (
            <div 
              key={i} 
              className="absolute bg-red-600/20 rounded-full blur-xl animate-pulse"
              style={{
                width: Math.random() * 100 + 50 + 'px',
                height: Math.random() * 100 + 50 + 'px',
                top: Math.random() * 100 + '%',
                left: Math.random() * 100 + '%',
                animationDelay: Math.random() * 5 + 's',
                animationDuration: Math.random() * 3 + 2 + 's'
              }}
            ></div>
          ))}
        </div>

        <div className="container mx-auto px-6 relative z-20 text-center">
          <div className="inline-block px-4 py-1 border border-red-600/30 bg-red-600/5 rounded-full mb-8">
            <span className="text-[10px] font-black tracking-[0.3em] text-red-500 uppercase italic">
              Cel mai mare proiect de Roleplay din România
            </span>
          </div>
          
          <h1 className="text-6xl md:text-9xl font-black tracking-tighter mb-6 italic leading-none">
            PHANTOM <span className="text-red-600 drop-shadow-[0_0_30px_rgba(220,38,38,0.5)]">RO</span>
          </h1>

          <p className="max-w-2xl mx-auto text-zinc-400 text-lg md:text-xl font-light mb-12 leading-relaxed">
            Descoperă o lume fără limite. Infrastructură de ultimă generație, 
            economie bazată pe realitate și sisteme create special pentru tine. 
            Ești gata să domini orașul?
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <a 
              href="https://discord.gg/DGZy7azxqm" 
              target="_blank"
              className="group relative bg-red-600 px-12 py-5 font-black text-sm tracking-widest skew-x-[-10deg] transition-all hover:scale-105 active:scale-95 shadow-[0_15px_30px_rgba(220,38,38,0.3)]"
            >
              <span className="inline-block skew-x-[10deg] flex items-center gap-3">
                <i className="fas fa-play"></i> JOACĂ ACUM
              </span>
              <div className="absolute inset-0 border-2 border-white/20 translate-x-2 translate-y-2 -z-10 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform"></div>
            </a>
            
            <a 
              href="https://discord.gg/DGZy7azxqm" 
              target="_blank"
              className="group border border-zinc-800 bg-zinc-950/50 backdrop-blur px-12 py-5 font-black text-sm tracking-widest skew-x-[-10deg] transition-all hover:bg-white hover:text-black"
            >
              <span className="inline-block skew-x-[10deg] flex items-center gap-3">
                <i className="fab fa-discord"></i> DISCORD
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* --- STATS SECTION --- */}
      <section className="bg-zinc-950 py-32 border-y border-white/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { n: '300+', t: 'Sloturi', i: 'fa-server', d: 'Capacitate maximă garantată' },
              { n: '500+', t: 'Mașini', i: 'fa-car', d: 'Modele reale configurate manual' },
              { n: '24/7', t: 'Uptime', i: 'fa-bolt', d: 'Stabilitate 99.9% fără lag' },
              { n: '100+', t: 'Membri', i: 'fa-users', d: 'Comunitate activă și unită' }
            ].map((s, idx) => (
              <div key={idx} className="p-8 border border-white/5 bg-black/40 hover:border-red-600/30 transition-all group">
                <i className={`fas ${s.i} text-red-600 text-3xl mb-6 group-hover:scale-110 transition-transform`}></i>
                <div className="text-4xl font-black mb-1">{s.n}</div>
                <div className="text-[10px] font-black tracking-widest text-red-500 mb-2 uppercase italic">{s.t}</div>
                <div className="text-xs text-zinc-500">{s.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- JOIN BANNER --- */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="bg-red-600 p-16 relative overflow-hidden skew-x-[-2deg]">
            <div className="absolute right-0 top-0 h-full opacity-10 pointer-events-none">
              <img src="/logo.png" className="h-full scale-150 rotate-12" alt="Decor" />
            </div>
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
              <div className="text-center md:text-left">
                <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4 italic uppercase leading-none text-white">
                  Ești gata să îți scrii <br /> propria poveste?
                </h2>
                <p className="text-red-100 font-bold tracking-widest uppercase text-xs">Alătură-te celor peste 100 de jucători activi!</p>
              </div>
              <a 
                href="https://discord.gg/DGZy7azxqm" 
                target="_blank"
                className="bg-white text-red-600 px-12 py-5 font-black text-sm tracking-widest skew-x-[5deg] hover:bg-black hover:text-white transition-all shadow-xl hover:scale-105"
              >
                CONECTEAZĂ-TE ACUM
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-black py-16 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10">
            <div>
              <div className="text-3xl font-black italic mb-2">PHANTOM <span className="text-red-600">RO</span></div>
              <p className="text-zinc-500 text-[10px] uppercase tracking-widest font-bold">Cel mai avansat server de Roleplay din România.</p>
            </div>
            
            <div className="flex flex-col items-center md:items-end">
              <div className="flex gap-8 text-zinc-400 text-xl mb-6">
                <a href="#" className="hover:text-red-600 transition-colors"><i className="fab fa-discord"></i></a>
                <a href="#" className="hover:text-red-600 transition-colors"><i className="fab fa-youtube"></i></a>
                <a href="#" className="hover:text-red-600 transition-colors"><i className="fab fa-instagram"></i></a>
                <a href="#" className="hover:text-red-600 transition-colors"><i className="fab fa-tiktok"></i></a>
              </div>
              <p className="text-zinc-600 text-[10px] uppercase tracking-[0.2em] font-bold">
                &copy; 2026 PHANTOM ROLEPLAY. TOATE DREPTURILE REZERVATE.
              </p>
            </div>
          </div>
          
          <div className="mt-16 pt-8 border-t border-white/5 text-center">
            <p className="text-zinc-700 text-[9px] uppercase tracking-[0.4em]">
              Creat cu pasiune pentru comunitatea de FiveM din România.
            </p>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.02);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #dc2626;
          border-radius: 10px;
        }
      `}</style>
    </main>
  );
}
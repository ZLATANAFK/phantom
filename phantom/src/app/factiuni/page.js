"use client";
import React, { useState } from 'react';

const factiuniData = [
  {
    id: 'politie',
    name: "POLIȚIA ROMÂNĂ",
    tag: "L.S.P.D.",
    icon: "fa-shield-halved",
    color: "blue",
    desc: "Menținerea ordinii publice și aplicarea legii cu toleranță zero.",
    stats: { dificultate: "Ridicată", sloturi: "Nelimitat", acces: "Aplicație" }
  },
  {
    id: 'smurd',
    name: "S.M.U.R.D.",
    tag: "MEDICAL",
    icon: "fa-truck-medical",
    color: "red",
    desc: "Serviciul de intervenție rapidă pentru salvarea vieților cetățenilor.",
    stats: { dificultate: "Medie", sloturi: "30", acces: "Aplicație" }
  },
  {
    id: 'diicot',
    name: "D.I.I.C.O.T.",
    tag: "S.A.S.",
    icon: "fa-mask-ventilation",
    color: "zinc",
    desc: "Combaterea crimei organizate și a terorismului la nivel înalt.",
    stats: { dificultate: "Extremă", sloturi: "15", acces: "Recrutare" }
  },
  {
    id: 'mecanici',
    name: "MECANICI",
    tag: "SERVICE",
    icon: "fa-screwdriver-wrench",
    color: "orange",
    desc: "Mentenanță auto și asistență rutieră pentru cele mai tari vehicule.",
    stats: { dificultate: "Scăzută", sloturi: "20", acces: "Interviu" }
  }
];

export default function FactiuniPage() {
  return (
    <main className="min-h-screen bg-[#050505] pt-32 pb-20 px-6 relative">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_rgba(220,38,38,0.05)_0%,_transparent_50%)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-20 text-center md:text-left">
          <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter uppercase leading-none mb-4">
            SISTEM <span className="text-red-600">FACȚIUNI</span>
          </h1>
          <p className="text-zinc-500 font-bold tracking-[0.4em] text-[10px] uppercase italic border-l-2 border-red-600 pl-4 inline-block">
            Structura organizațională PHANTOM RO
          </p>
        </div>

        {/* --- GUVERNAMENTALE & SERVICII --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {factiuniData.map((f) => (
            <div key={f.id} className="group relative bg-zinc-950/50 border border-white/5 p-6 hover:border-red-600/40 transition-all duration-500 overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                <i className={`fas ${f.icon} text-6xl`}></i>
              </div>
              
              <div className="relative z-10">
                <span className="text-[9px] font-black tracking-widest text-red-600 uppercase mb-2 block">{f.tag}</span>
                <h3 className="text-2xl font-black italic uppercase mb-4 tracking-tighter">{f.name}</h3>
                <p className="text-zinc-500 text-xs mb-6 h-12 leading-relaxed">{f.desc}</p>
                
                <div className="space-y-2 mb-8 text-[10px] font-bold uppercase tracking-widest">
                  <div className="flex justify-between border-b border-white/5 pb-1">
                    <span className="text-zinc-600 text-[9px]">Dificultate</span>
                    <span className="text-zinc-300 italic">{f.stats.dificultate}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-1">
                    <span className="text-zinc-600 text-[9px]">Acces</span>
                    <span className="text-zinc-300 italic">{f.stats.acces}</span>
                  </div>
                </div>

                <button className="w-full bg-white/5 border border-white/10 py-3 text-[9px] font-black uppercase tracking-widest hover:bg-red-600 hover:border-red-600 transition-all skew-x-[-10deg]">
                  Detalii Aplicație
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* --- SECTIUNEA MAFII (SECRET/LOCKED) --- */}
        <div className="border-t border-white/5 pt-16">
          <div className="flex items-center gap-6 mb-12">
            <h2 className="text-4xl font-black italic tracking-tighter uppercase">ORGANIZAȚII <span className="text-red-600">ILEGALE</span></h2>
            <div className="flex-1 h-[1px] bg-gradient-to-r from-red-600/50 to-transparent"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="relative group grayscale opacity-50 overflow-hidden bg-zinc-950 border border-dashed border-white/10 p-12 text-center">
                <div className="absolute inset-0 bg-red-600/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <i className="fas fa-lock text-zinc-800 text-4xl mb-4 group-hover:text-red-600 transition-colors"></i>
                <h4 className="text-zinc-600 font-black tracking-widest uppercase text-sm mb-2 italic">Slot Mafie #{i}</h4>
                <p className="text-zinc-800 text-[9px] font-bold uppercase tracking-[0.3em]">Informații Clasificate / Necunoscut</p>
                
                {/* Scanner effect line */}
                <div className="absolute top-0 left-0 w-full h-[1px] bg-red-600/40 animate-scan pointer-events-none"></div>
              </div>
            ))}
          </div>
        </div>

      </div>

      <style jsx global>{`
        @keyframes scan {
          0% { top: 0%; }
          100% { top: 100%; }
        }
        .animate-scan {
          animation: scan 3s linear infinite;
        }
      `}</style>
    </main>
  );
}
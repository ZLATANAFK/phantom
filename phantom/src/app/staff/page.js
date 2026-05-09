"use client";
import React from 'react';

const staffMembers = [
  {
    name: "STILATU",
    role: "OWNER",
    discordId: "609458649252888585",
    color: "from-red-600 to-red-900",
  },
  {
    name: "PSYCRONYX",
    role: "OWNER",
    discordId: "1043066753065959464",
    color: "from-red-600 to-red-900",
  },
  {
    name: "MARCELO",
    role: "SUPERVIZOR",
    discordId: "725972681941581944",
    color: "from-zinc-600 to-zinc-800",
  }
];

export default function StaffPage() {
  return (
    <main className="min-h-screen bg-[#050505] pt-32 pb-20 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-24">
          <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter mb-4 uppercase">
            ECHIPA <span className="text-red-600 drop-shadow-[0_0_15px_rgba(220,38,38,0.5)]">STAFF</span>
          </h1>
          <p className="text-zinc-500 font-bold tracking-[0.4em] text-[10px] uppercase italic">
            Managementul PHANTOM ROLEPLAY
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {staffMembers.map((member, idx) => (
            <div 
              key={idx} 
              className="group relative bg-zinc-950 border border-white/5 p-1 transition-all duration-500 hover:border-red-600/50 hover:-translate-y-2"
            >
              <div className="bg-[#080808] p-8 relative overflow-hidden">
                <div className="relative w-32 h-32 mx-auto mb-8">
                  <div className={`absolute inset-0 bg-gradient-to-tr ${member.color} rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity`}></div>
                  
                  
                  <img 
                    src={`https://unavatar.io/discord/${member.discordId}`} 
                    alt={member.name}
                    className="w-full h-full rounded-full border-2 border-red-600/20 relative z-10 grayscale group-hover:grayscale-0 transition-all duration-500 object-cover bg-zinc-900"
                    onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${member.name}&background=dc2626&color=fff`; }}
                  />
                  
                  <div className="absolute bottom-1 right-1 w-6 h-6 bg-green-500 border-4 border-[#080808] rounded-full z-20"></div>
                </div>

                <div className="text-center">
                  <h3 className="text-3xl font-black italic tracking-tighter mb-1 uppercase group-hover:text-red-600 transition-colors">
                    {member.name}
                  </h3>
                  <div className="text-red-600 text-[10px] font-black tracking-[0.3em] uppercase mb-8 italic text-center">
                    {member.role}
                  </div>

                  <div className="space-y-3">
                    <div className="bg-black/50 border border-white/5 py-3 px-4 rounded-sm flex items-center justify-between group/id overflow-hidden">
                      <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Discord ID</span>
                      <span className="text-[10px] font-mono text-zinc-300 group-hover/id:text-white transition-colors">
                        {member.discordId}
                      </span>
                    </div>
                    
                    
                    <a 
                      href={`https://discord.com/users/${member.discordId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full bg-red-600 hover:bg-red-700 py-3 text-[10px] font-black uppercase tracking-widest skew-x-[-10deg] transition-all text-center text-white"
                    >
                      PROFIL UTILIZATOR
                    </a>
                  </div>
                </div>
              </div>
              <div className="h-1 w-0 group-hover:w-full bg-red-600 transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
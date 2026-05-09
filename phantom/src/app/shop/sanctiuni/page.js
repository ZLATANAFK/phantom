import Link from 'next/link';

export default function SanctiuniPage() {
  const administrative = [
    { name: 'SCOATERE JAIL', price: '5€ / 25 Lei', icon: '⛓️' },
    { name: 'SCOATERE WARN', price: '5€ / 25 Lei', icon: '⚠️' },
    { name: 'MAFIA-WARN', price: '10€ / 50 Lei', icon: '🕶️' },
  ];

  const reabilitare = [
    { name: 'BAN TEMPORAR', price: '10€ / 50 Lei', icon: '⏳' },
    { name: 'BAN PERMANENT (CONT)', price: '20€ / 100 Lei', icon: '🔐' },
    { name: 'UNBAN IP / HWID', price: '30€ / 150 Lei', icon: '🌐' },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-32 pb-20 px-4 font-sans">
      {/* Overlay Efect Scanare / Grid */}
      <div className="fixed inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
      
      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Buton Inapoi */}
        <Link href="/shop" className="inline-flex items-center text-zinc-500 hover:text-red-500 transition-colors mb-8 font-bold tracking-widest text-xs">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          ÎNAPOI LA CATEGORII
        </Link>

        {/* Header Sectiune */}
        <div className="relative bg-zinc-900/30 border-l-4 border-red-600 p-8 mb-12 backdrop-blur-md">
          <h1 className="text-5xl font-black italic tracking-tighter uppercase">
            🛡️ REABILITARE <span className="text-red-600 underline decoration-2 underline-offset-8">SANCȚIUNI</span>
          </h1>
          <p className="mt-4 text-zinc-400 font-medium italic">Șterge-ți trecutul și revino pe străzi în Phantom Romania!</p>
          <div className="absolute top-0 right-0 p-4 opacity-10 text-6xl font-black italic uppercase select-none">JUSTICE</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Coloana 1: Administrative */}
          <div className="space-y-6">
            <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl overflow-hidden shadow-2xl shadow-red-900/10">
              <div className="bg-red-600/20 p-4 border-b border-red-600/30">
                <h2 className="font-black italic tracking-widest uppercase flex items-center">
                  <span className="mr-2">⚖️</span> SANCȚIUNI ADMINISTRATIVE
                </h2>
              </div>
              <div className="p-2">
                {administrative.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 hover:bg-white/5 transition-colors border-b border-zinc-800 last:border-0 group">
                    <div className="flex items-center space-x-4">
                      <span className="text-2xl group-hover:scale-125 transition-transform">{item.icon}</span>
                      <span className="font-bold tracking-tight italic group-hover:text-red-500 transition-colors">{item.name}</span>
                    </div>
                    <div className="bg-zinc-800 px-4 py-1 rounded-full text-red-500 font-black text-sm border border-red-600/20 uppercase tracking-tighter">
                      {item.price}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pachete Fresh Start */}
            <div className="bg-gradient-to-br from-zinc-900 to-red-950/30 border border-red-600/50 rounded-xl p-6 relative overflow-hidden group">
              <div className="absolute -right-8 -top-8 w-24 h-24 bg-red-600 blur-[60px] opacity-20"></div>
              <h2 className="text-xl font-black italic tracking-tighter mb-6 flex items-center">
                <span className="mr-2 text-red-500 italic font-black">📜</span> PACHETE "FRESH START"
              </h2>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 border-l-2 border-zinc-700 bg-zinc-800/30">
                  <span className="font-bold text-sm">🧹 CLEAN CHARACTER (CK)</span>
                  <span className="text-red-500 font-black">15€ / 75 Lei</span>
                </div>
                <div className="p-4 border-2 border-red-600 rounded-lg bg-red-600/5 relative">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-black text-lg text-white italic tracking-tighter">👑 FULL REHABILITATION</span>
                    <span className="text-red-500 font-black">25€ / 125 Lei</span>
                  </div>
                  <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest leading-tight">
                    (Unban Permanent + Ștergere toate Warn-urile acumulate pe cont)
                  </p>
                  <div className="absolute -top-3 left-4 bg-red-600 px-2 py-0.5 rounded text-[8px] font-black uppercase">RECOMANDAT</div>
                </div>
              </div>
            </div>
          </div>

          {/* Coloana 2: Reabilitare Ban & Regulament */}
          <div className="space-y-6">
            <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl overflow-hidden shadow-2xl shadow-red-900/10">
              <div className="bg-red-600/20 p-4 border-b border-red-600/30 text-right">
                <h2 className="font-black italic tracking-widest uppercase flex items-center justify-end">
                  REABILITARE ACCES (BAN) <span className="ml-2">🚫</span>
                </h2>
              </div>
              <div className="p-2">
                {reabilitare.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 hover:bg-white/5 transition-colors border-b border-zinc-800 last:border-0 group">
                    <div className="bg-zinc-800 px-4 py-1 rounded-full text-red-500 font-black text-sm border border-red-600/20 uppercase tracking-tighter">
                      {item.price}
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="font-bold tracking-tight italic group-hover:text-red-500 transition-colors text-right">{item.name}</span>
                      <span className="text-2xl group-hover:scale-125 transition-transform">{item.icon}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Regulament Scurt */}
            <div className="bg-black/40 border border-zinc-800 p-6 rounded-xl">
              <h3 className="text-red-600 font-black italic tracking-widest text-xs mb-4 uppercase">⚠️ REGULAMENT PHANTOM:</h3>
              <ul className="space-y-3 text-xs font-medium text-zinc-400 leading-relaxed italic">
                <li className="flex items-start">
                  <span className="text-red-600 mr-2 font-bold">01.</span>
                  Dacă primești <span className="text-white font-bold">BAN pentru CHEATS</span>, unban-ul este posibil DOAR după o discuție cu Fondatorul.
                </li>
                <li className="flex items-start">
                  <span className="text-red-600 mr-2 font-bold">02.</span>
                  TOATE PLĂȚILE SUNT <span className="text-white font-bold italic underline decoration-red-600">NERAMBURSABILE</span>!
                </li>
              </ul>
            </div>

            {/* CTA Discord */}
            <a href="https://discord.gg/DGZy7azxqm" target="_blank" rel="noopener noreferrer" className="block group">
              <div className="bg-red-600 p-4 rounded-xl text-center shadow-lg shadow-red-600/20 group-hover:bg-red-700 transition-all transform group-hover:scale-[1.02]">
                <p className="text-[10px] font-black tracking-widest uppercase mb-1">CUMPĂRĂ ACUM</p>
                <h4 className="text-lg font-black italic uppercase">DESCHIDE TICKET DONAȚII</h4>
              </div>
            </a>
          </div>

        </div>

        {/* Footer Info */}
        <div className="mt-16 text-center">
            <p className="text-zinc-600 text-[10px] font-bold tracking-[0.3em] uppercase">
              ⚡ PHANTOM ROMANIA - JOACĂ RESPONSABIL! ⚡
            </p>
        </div>

      </div>
    </div>
  );
}
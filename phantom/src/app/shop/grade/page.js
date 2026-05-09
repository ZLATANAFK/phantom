import Link from 'next/link';

export default function GradeStaffPage() {
  const beneficii = [
    { title: 'ACCES ADMIN', desc: 'Moderarea scenariilor de Roleplay în timp real.', icon: '⚙️' },
    { title: 'SUPRAVEGHERE', desc: 'Verificarea jucătorilor prin sistemul de Spectate & Logs.', icon: '🔍' },
    { title: 'SUPORT BIROU', desc: 'Preluarea și rezolvarea rapidă a tichetelor (Reports).', icon: '🎫' },
    { title: 'STATUT SPECIAL', desc: 'Grad dedicat pe Discord și insignă unică în joc.', icon: '🛡️' },
    { title: 'STAFF-CHAT', desc: 'Canal de comunicare directă cu Fondatorii serverului.', icon: '💬' },
  ];

  const reguli = [
    { id: '01', text: 'ABUZUL = REMOVE + BLACKLIST (Fără refund sub nicio formă).' },
    { id: '02', text: 'MONITORIZARE: Orice acțiune administrativă este înregistrată în LOGS.' },
    { id: '03', text: 'SCENARII RP: Interzisă folosirea gradului în scop personal sau favoritisme.' },
    { id: '04', text: 'SISTEM WARN: 3/3 STAFF-WARN duce la PIERDEREA FUNCȚIEI imediat.' },
  ];

  return (
    <div className="min-h-screen bg-[#020202] text-white pt-32 pb-20 px-4 font-sans selection:bg-red-600">
      {/* Background Grid & Glow */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(185,28,28,0.08),transparent_70%)]"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header Navigation */}
        <div className="mb-12">
          <Link href="/shop" className="group flex items-center text-zinc-500 hover:text-red-500 transition-all font-black italic tracking-widest text-xs uppercase">
            <span className="mr-3 transform group-hover:-translate-x-2 transition-transform">←</span> Return to Shop Base
          </Link>
        </div>

        {/* Main Hero Section */}
        <div className="bg-zinc-900/30 border border-zinc-800 p-10 rounded-sm mb-12 backdrop-blur-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 blur-3xl rounded-full -mr-16 -mt-16"></div>
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div>
              <h4 className="text-red-600 font-black tracking-[0.4em] text-[10px] uppercase mb-2 animate-pulse">Recrutare Activă // PHANTOM Staff</h4>
              <h1 className="text-6xl font-black italic tracking-tighter uppercase leading-none">
                HELPER <span className="text-zinc-500">VIP</span>
              </h1>
              <div className="flex items-center mt-6 space-x-4">
                <div className="bg-red-600 px-6 py-2 font-black text-xl italic tracking-tighter skew-x-[-10deg]">
                  20€ / 100 Lei
                </div>
                <span className="text-zinc-500 font-bold text-xs uppercase tracking-widest">Acces Permanent*</span>
              </div>
            </div>
            
            <div className="bg-black/60 border border-red-600/30 p-6 max-w-xs">
                <div className="flex justify-between items-end mb-4">
                    <span className="text-[10px] font-black uppercase text-zinc-400 tracking-widest">Examen Admitere</span>
                    <span className="text-red-500 font-black text-xs italic">TEST_REQUIRED</span>
                </div>
                <div className="w-full bg-zinc-800 h-1.5 mb-4">
                    <div className="bg-red-600 h-full w-[15%] animate-pulse shadow-[0_0_10px_#dc2626]"></div>
                </div>
                <p className="text-[10px] text-zinc-500 italic leading-relaxed">
                   Plata NU garantează funcția. Vei susține un test din regulament. Eșuezi de 3 ori = amânare!
                </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Coloana Stanga: Beneficii */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-xl font-black italic tracking-tighter border-l-4 border-red-600 pl-4 uppercase">
              Beneficii & Responsabilități
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {beneficii.map((b, i) => (
                <div key={i} className="group bg-zinc-900/50 border border-zinc-800 p-6 hover:border-red-600/50 transition-all duration-300">
                  <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">{b.icon}</div>
                  <h3 className="font-black italic text-sm tracking-widest uppercase mb-2 group-hover:text-red-500 transition-colors">{b.title}</h3>
                  <p className="text-zinc-500 text-xs leading-relaxed font-medium uppercase italic">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Coloana Dreapta: Regulament Staff */}
          <div className="space-y-6">
            <div className="bg-red-950/10 border border-red-900/40 p-8 rounded-sm">
                <h2 className="text-lg font-black italic tracking-tighter text-red-600 mb-6 uppercase flex items-center">
                    <span className="w-4 h-4 bg-red-600 mr-3 inline-block"></span> Regulament Staff
                </h2>
                <div className="space-y-6">
                    {reguli.map((r) => (
                        <div key={r.id} className="flex gap-4">
                            <span className="font-black text-xs text-red-600 opacity-50">{r.id}</span>
                            <p className="text-[11px] font-bold text-zinc-400 uppercase leading-normal italic">{r.text}</p>
                        </div>
                    ))}
                </div>
                
                <div className="mt-10 pt-6 border-t border-red-900/20">
                    <p className="text-[9px] text-zinc-600 font-black tracking-widest text-center uppercase mb-6 italic">
                      Plățile sunt nerambursabile conform termenilor.
                    </p>
                    <Link href="https://discord.gg/DGZy7azxqm" target="_blank" className="relative block group">
                        <div className="absolute inset-0 bg-red-600 blur-sm opacity-20 group-hover:opacity-60 transition-opacity"></div>
                        <button className="relative w-full bg-red-600 py-4 text-black font-[1000] italic uppercase tracking-tighter group-hover:bg-white transition-all">
                           CUMPĂRĂ & SUSȚINE TESTUL
                        </button>
                    </Link>
                </div>
            </div>

            <div className="p-6 bg-zinc-900/20 border border-zinc-800 text-center">
                <p className="text-[10px] font-black tracking-[0.2em] text-zinc-500 uppercase">
                    ⚡ AJUTĂ COMUNITATEA ȘI FII UN EXEMPLU! ⚡
                </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
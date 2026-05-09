import Link from 'next/link';

export default function BoostShopPage() {
  const boostLevels = [
    {
      level: '1x DISCORD BOOST',
      price: 'STARTER BOOSTER',
      icon: '💎',
      color: 'from-blue-600 to-indigo-600',
      benefits: [
        { text: '10.000.000 $ (Bani CURAȚI în Bancă)', bold: true },
        { text: 'KIT BOOSTER: 3x Vestă + 1x Radio', bold: false },
        { text: 'ROL & CULOARE: Nume special Discord/Joc', bold: true },
      ]
    },
    {
      level: '2x DISCORD BOOST',
      price: 'ELITE BOOSTER',
      icon: '💎💎',
      color: 'from-purple-600 to-pink-600',
      popular: true,
      benefits: [
        { text: '15.000.000 $ (Bani CURAȚI în Bancă)', bold: true },
        { text: 'VEHICUL: MOPED (Permanent în Garaj)', bold: true },
        { text: 'PRIORITATE: Intrare pe server (Queue Bypass)', bold: true },
      ]
    },
    {
      level: '3x DISCORD BOOST',
      price: 'ULTIMATE BOOSTER',
      icon: '💎💎💎',
      color: 'from-red-600 to-orange-600',
      benefits: [
        { text: 'PLOT BOOSTERI: Acces interior Vilă', bold: true },
        { text: 'Zonă de relaxare & Seif Comun', bold: false },
        { text: 'SERVICE GRATUIT: Tuning de bază mașină', bold: true },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#060606] text-white pt-32 pb-20 px-4 overflow-hidden">
      {/* Discord Nitro Glow Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-indigo-600/10 blur-[180px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-fuchsia-600/10 blur-[180px] rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Nav Back */}
        <div className="mb-10">
          <Link href="/shop" className="group inline-flex items-center text-zinc-500 hover:text-indigo-400 transition-all font-black italic tracking-widest text-xs uppercase">
            <span className="mr-3 transform group-hover:-translate-x-2 transition-transform">←</span> BACK_TO_DASHBOARD
          </Link>
        </div>

        {/* Hero Section */}
        <div className="text-center mb-24">
          <div className="inline-block px-4 py-1 bg-indigo-600/20 border border-indigo-500/30 rounded-full mb-6">
             <span className="text-indigo-400 text-[10px] font-black tracking-[0.4em] uppercase uppercase">Official Phantom Partner</span>
          </div>
          <h1 className="text-8xl font-[1000] italic tracking-tighter uppercase leading-none mb-4">
            SERVER <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 animate-gradient-x">BOOST</span>
          </h1>
          <p className="text-zinc-400 font-bold uppercase italic text-sm tracking-widest">Susține comunitatea și deblochează recompense legendare!</p>
        </div>

        {/* Grid Boost Levels */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {boostLevels.map((lvl, i) => (
            <div key={i} className="relative group">
              {lvl.popular && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-20 bg-white text-black px-6 py-1 font-black italic text-[10px] tracking-widest uppercase skew-x-[-15deg] shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                  MOST POPULAR
                </div>
              )}
              
              <div className="relative h-full bg-zinc-900/40 border border-zinc-800 p-8 rounded-2xl backdrop-blur-md group-hover:border-indigo-500/50 transition-all duration-500 group-hover:-translate-y-2">
                <div className={`absolute inset-0 bg-gradient-to-br ${lvl.color} opacity-0 group-hover:opacity-5 transition-opacity rounded-2xl`}></div>
                
                <div className="text-4xl mb-6">{lvl.icon}</div>
                <h2 className="text-2xl font-black italic tracking-tighter uppercase mb-1">{lvl.level}</h2>
                <div className="text-zinc-500 font-black text-[10px] tracking-[0.2em] mb-8 uppercase italic border-b border-zinc-800 pb-4">{lvl.price}</div>
                
                <ul className="space-y-4 mb-12">
                  {lvl.benefits.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-indigo-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className={`text-xs uppercase italic tracking-tight ${b.bold ? 'font-black text-zinc-200' : 'font-medium text-zinc-500'}`}>
                        {b.text}
                      </span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-4 rounded-xl font-black italic uppercase tracking-widest text-xs transition-all border border-white/10 hover:bg-white hover:text-black shadow-xl`}>
                  ACTIVATE BOOST
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Information & Rules */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center bg-zinc-900/20 border border-zinc-800 p-10 rounded-3xl">
          <div>
            <h3 className="text-indigo-500 font-black italic tracking-widest uppercase text-xs mb-6 flex items-center">
              <span className="w-8 h-[2px] bg-indigo-500 mr-4"></span> REGULAMENT BOOSTERI
            </h3>
            <div className="space-y-4">
              <p className="text-[11px] font-bold text-zinc-400 uppercase leading-relaxed italic border-l-2 border-zinc-800 pl-4">
                01. Beneficiile se primesc <span className="text-white">AUTOMAT</span> imediat după oferirea boost-ului pe server.
              </p>
              <p className="text-[11px] font-bold text-zinc-400 uppercase leading-relaxed italic border-l-2 border-zinc-800 pl-4">
                02. Recompensele sunt <span className="text-white">PERSONALE</span> și nu pot fi transferate sau vândute.
              </p>
              <p className="text-[11px] font-bold text-zinc-400 uppercase leading-relaxed italic border-l-2 border-zinc-800 pl-4">
                03. Retragerea boost-ului duce la <span className="text-red-500">PIERDEREA</span> imediată a accesului la Plot/Rol.
              </p>
            </div>
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-zinc-500 font-black italic text-[10px] tracking-[0.3em] uppercase mb-6">Ready to help us?</p>
            <a href="https://discord.gg/DGZy7azxqm" target="_blank" className="inline-block px-12 py-5 bg-indigo-600 hover:bg-white hover:text-indigo-600 text-white font-[1000] italic uppercase tracking-widest transition-all shadow-[0_0_30px_rgba(79,70,229,0.4)]">
               SERVER BOOST NOW 🚀
            </a>
          </div>
        </div>

        {/* Footer info */}
        <p className="mt-16 text-center text-[10px] font-black tracking-[0.5em] text-zinc-700 uppercase italic">
           ⚡ PHANTOM ROMANIA - SUSTAIN THE FUTURE ⚡
        </p>

      </div>
    </div>
  );
}
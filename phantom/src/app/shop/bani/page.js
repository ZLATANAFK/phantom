import Link from 'next/link';

export default function BaniShopPage() {
  const pachete = [
    {
      id: 'INFLUENCER',
      price: '20€ / 100 Lei',
      cash: '30.000.000 $',
      cashSub: '(20 MILIOANE)',
      benefits: ['Masină care NU este pe stock', 'Fonduri 100% LEGALIZATE (Bancă)'],
      color: 'border-zinc-700',
      glow: 'shadow-zinc-500/10'
    },
    {
      id: 'BOSS DE ORAȘ',
      price: '30€ / 150 Lei',
      cash: '45.000.000 $',
      cashSub: '(35 MILIOANE)',
      benefits: ['1x Mașină VIP la alegere (Dealer)', 'Masină care NU este pe stock', 'Rol [DONATOR GOLD] Discord/Joc'],
      color: 'border-yellow-600',
      glow: 'shadow-yellow-600/20',
      featured: true
    },
    {
      id: 'LEGENDĂ PHANTOM',
      price: '45€ / 225 Lei',
      cash: '70.000.000 $',
      cashSub: '(55 MILIOANE)',
      benefits: ['1x Vilă Custom (Interior la alegere)', 'Masină care NU este pe stock', 'CEA MAI BUNĂ VALOARE DIN ORAȘ!'],
      color: 'border-yellow-500',
      glow: 'shadow-yellow-500/30'
    },
    {
      id: 'TYCOON ULTIMATE',
      price: '75€ / 375 Lei',
      cash: '150.000.000 $',
      cashSub: '(150 MILIOANE)',
      benefits: ['Status: Cel mai bogat cetățean', 'Masină care NU este pe stock', '🎁 BONUS: Mafie standard!'],
      color: 'border-red-600',
      glow: 'shadow-red-600/40',
      ultra: true
    }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-32 pb-20 px-4">
      {/* Background Gold Gradients */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-yellow-600/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-red-600/5 blur-[120px] rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Nav Header */}
        <div className="mb-12">
          <Link href="/shop" className="group flex items-center text-zinc-500 hover:text-yellow-500 transition-all font-black italic tracking-widest text-[10px] uppercase">
            <span className="mr-3 transform group-hover:-translate-x-2 transition-transform">←</span> EXIT_VAULT
          </Link>
        </div>

        {/* Title Section */}
        <div className="text-center mb-20 relative">
          <h4 className="text-yellow-600 font-black tracking-[0.5em] text-[10px] uppercase mb-4 animate-pulse italic">
            Phantom Economy // High-Roller Status
          </h4>
          <h1 className="text-7xl md:text-8xl font-[1000] italic tracking-tighter uppercase leading-none mb-6">
            PACHETE <span className="text-transparent bg-clip-text bg-gradient-to-b from-yellow-300 via-yellow-600 to-yellow-800">CASH</span>
          </h1>
          <div className="flex justify-center items-center gap-4">
             <div className="h-[1px] w-12 bg-yellow-600/50"></div>
             <p className="text-zinc-500 font-bold uppercase italic text-[11px] tracking-widest">STATUS: TRANSFER PRIORITAR (INSTANT)</p>
             <div className="h-[1px] w-12 bg-yellow-600/50"></div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {pachete.map((p, i) => (
            <div key={i} className={`relative group flex flex-col bg-zinc-900/40 border-2 ${p.color} p-8 rounded-none transition-all duration-500 hover:scale-[1.05] ${p.glow} shadow-2xl`}>
              
              {p.featured && (
                <div className="absolute -top-4 left-0 right-0 text-center">
                  <span className="bg-yellow-600 text-black px-4 py-1 font-black italic text-[10px] uppercase tracking-tighter">
                    RECOMANDAT
                  </span>
                </div>
              )}

              {p.ultra && (
                <div className="absolute -top-4 left-0 right-0 text-center">
                  <span className="bg-red-600 text-white px-4 py-1 font-black italic text-[10px] uppercase tracking-tighter animate-bounce">
                    LIMITAT
                  </span>
                </div>
              )}

              <div className="mb-8">
                <h2 className="text-xl font-black italic tracking-tighter uppercase text-zinc-400 group-hover:text-white transition-colors">{p.id}</h2>
                <div className="h-1 w-10 bg-yellow-600 mt-2"></div>
              </div>

              <div className="mb-8 flex flex-col">
                <span className="text-4xl font-[1000] italic tracking-tighter text-white group-hover:text-yellow-500 transition-colors">{p.cash}</span>
                <span className="text-xs font-black text-zinc-600 italic">{p.cashSub}</span>
              </div>

              <ul className="space-y-4 mb-10 flex-grow">
                {p.benefits.map((b, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-yellow-600 font-bold text-xs">»</span>
                    <span className="text-[10px] font-black uppercase italic text-zinc-400 leading-tight">{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto">
                <div className="text-center mb-6 py-2 border-y border-zinc-800">
                   <span className="text-lg font-[1000] italic tracking-tighter text-yellow-600">{p.price}</span>
                </div>
                <a href="https://discord.gg/DGZy7azxqm" target="_blank" className="block relative overflow-hidden group/btn">
                  <div className="absolute inset-0 bg-yellow-600 translate-y-[100%] group-hover/btn:translate-y-0 transition-transform duration-300"></div>
                  <button className="relative w-full border border-yellow-600 py-4 text-xs font-black italic uppercase tracking-widest group-hover/btn:text-black transition-colors">
                    ACHIZIȚIE TICKET
                  </button>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Info */}
        <div className="mt-20 border-t border-zinc-900 pt-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">
            <div className="space-y-4">
              <h3 className="text-yellow-600 font-black italic text-xs uppercase tracking-widest flex items-center gap-2">
                <span className="w-2 h-2 bg-yellow-600 rounded-full animate-ping"></span> REGULAMENT FINANCIAR
              </h3>
              <p className="text-[10px] font-bold text-zinc-500 italic uppercase leading-relaxed">
                01. Banii sunt adăugați direct în contul bancar de un Fondator.<br/>
                02. Sumele mari sunt protejate anti-hack/anti-wipe.
              </p>
            </div>
            <div className="text-center">
               <p className="text-4xl font-black italic tracking-tighter text-white/5 uppercase select-none">
                 VAULT_SECURED
               </p>
            </div>
            <div className="text-right space-y-4">
              <p className="text-[10px] font-black text-zinc-600 uppercase italic tracking-widest leading-relaxed">
                PLĂȚILE SUNT NERAMBURSABILE.<br/>
                CINE ARE MILIOANELE, FACE REGULILE!
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
import Link from 'next/link';

export default function ShopPage() {
  const categories = [
    { id: 1, name: 'BOOST SERVER', slug: 'boost', desc: 'Accelerare progres și beneficii exclusive.', icon: '🚀' },
    { id: 2, name: 'SANCȚIUNI', slug: 'sanctiuni', desc: 'Revizuire istoric și pachete de unban.', icon: '⚖️' },
    { id: 3, name: 'MAFIE / SINDICAT', slug: 'mafie', desc: 'Pachete pentru facțiuni ilegale și arme.', icon: '🔫' },
    { id: 4, name: 'ECONOMIE / BANI', slug: 'bani', desc: 'Suplimentare fonduri valută locală.', icon: '💰' },
    { id: 5, name: 'GRADE VIP', slug: 'grade', desc: 'Statut special și acces la comenzi unice.', icon: '👑' },
    { id: 6, name: 'CUSTOM ITEMS', slug: 'custom', desc: 'Haine, mașini și proprietăți unice.', icon: '🏎️' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-32 pb-20 px-4">
      {/* Background Decorativ */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-red-600 blur-[120px] rounded-full"></div>
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-red-900 blur-[120px] rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Shop */}
        <div className="text-center mb-16">
          <h1 className="text-6xl font-black tracking-tighter italic uppercase mb-4">
            PHANTOM <span className="text-red-600 italic">STORE</span>
          </h1>
          <div className="w-24 h-1 bg-red-600 mx-auto mb-6"></div>
          <p className="text-zinc-400 max-w-2xl mx-auto font-medium tracking-wide">
            Alege categoria dorită pentru a vedea ofertele disponibile. 
            Toate achizițiile ajută la întreținerea și dezvoltarea serverului nostru.
          </p>
        </div>

        {/* Grid Categorii */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((item) => (
            <Link key={item.id} href={`/shop/${item.slug}`} className="group">
              <div className="relative overflow-hidden bg-zinc-900/50 border border-zinc-800 p-8 rounded-2xl transition-all duration-300 group-hover:border-red-600 group-hover:translate-y-[-5px] backdrop-blur-sm">
                
                {/* Glow Effect la Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="relative z-10">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                  <h3 className="text-2xl font-black italic tracking-tighter mb-2 uppercase group-hover:text-red-500 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-zinc-500 text-sm leading-relaxed mb-6">
                    {item.desc}
                  </p>
                  
                  <div className="flex items-center text-xs font-bold tracking-widest uppercase text-red-600">
                    Vezi Detalii 
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                </div>

                {/* Decoratie colt */}
                <div className="absolute -bottom-2 -right-2 text-zinc-800/20 text-8xl font-black italic pointer-events-none group-hover:text-red-600/5 transition-colors">
                  {item.id}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Footer info shop */}
        <div className="mt-20 p-8 bg-red-600/5 border border-red-600/20 rounded-3xl text-center">
          <p className="text-zinc-400 text-sm">
            Ai nevoie de ajutor? Contactează un administrator pe serverul de 
            <span className="text-white font-bold italic ml-1">DISCORD</span>. 
            Livrarea produselor se face automat în maxim 5-10 minute.
          </p>
        </div>
      </div>
    </div>
  );
}
import Link from 'next/link';

export default function CustomShopPage() {
  const caracter = [
    { name: 'Număr Telefon GOLD', price: '5€ / 25 Lei', desc: 'Exemplu: 777-777 pentru un profil de impact.', icon: '🆔' },
    { name: 'Număr Înmatriculare', price: '5€ / 25 Lei', desc: 'Plăcuță custom (ex: PHANTOM) pe orice mașină.', icon: '💳' },
    { name: 'Skin Custom / PED', price: '20€ / 100 Lei', desc: 'Import haine unice sau skin complet de personaj.', icon: '🎭' },
    { name: 'Resetare Cazier', price: '10€ / 50 Lei', desc: 'Ștergerea istoricului judiciar (IC) definitiv.', icon: '🧹' },
  ];

  const business = [
    { name: 'Service Auto / Tuning', price: '40€ / 200 Lei', desc: 'Afacere proprie cu acces la meniu de tuning.', icon: '🛠️' },
    { name: 'Interior Vilă', price: '15€ / 75 Lei', desc: 'Mapping personalizat pentru proprietatea ta.', icon: '🏰' },
  ];

  const mafii = [
    { name: 'Locație Farm Nouă', price: '20€ / 100 Lei', desc: 'Adăugare punct de farm ilegal în zonă dorită.', icon: '📍' },
    { name: 'Armă Exclusivă', price: '20€ / 100 Lei', desc: 'Model unic de armă adăugat în GunShop-ul tău.', icon: '🔫' },
    { name: 'Mapping Sediu', price: '20€ / 100 Lei', desc: 'Obiecte, porți sau bariere la sediul mafiei.', icon: '🚧' },
  ];

  return (
    <div className="min-h-screen bg-[#030303] text-white pt-32 pb-20 px-4">
      {/* Background FX - Cyan/Diamond Glow */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-cyan-600/10 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-blue-900/10 blur-[150px] rounded-full"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Navigation */}
        <div className="mb-12 flex justify-between items-center">
          <Link href="/shop" className="group flex items-center text-zinc-500 hover:text-cyan-500 transition-all font-black italic tracking-widest text-[10px] uppercase">
            <span className="mr-3 transform group-hover:-translate-x-2 transition-transform">{"<<<"}</span> Înapoi la Store
          </Link>
          <div className="h-[1px] flex-grow mx-8 bg-gradient-to-r from-transparent via-zinc-800 to-transparent"></div>
        </div>

        {/* Header Section */}
        <div className="text-center mb-20">
          <h4 className="text-cyan-500 font-black tracking-[0.5em] text-[10px] uppercase mb-4 animate-pulse">Servicii de Elită // Phantom Custom</h4>
          <h1 className="text-7xl font-black italic tracking-tighter uppercase leading-none mb-6">
            IMAGINAȚIA E <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-600">LIMITA</span>
          </h1>
          <p className="max-w-2xl mx-auto text-zinc-500 font-bold uppercase italic text-xs tracking-wider leading-relaxed">
            Ai o idee unică? Noi o punem în aplicare. Orice solicitare se discută direct cu <span className="text-white">FONDATORUL</span>.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="space-y-24">
          
          {/* Sectiune 1: Caracter */}
          <section>
            <div className="flex items-center gap-4 mb-10">
              <span className="text-cyan-500 font-mono text-xl">01/</span>
              <h2 className="text-3xl font-black italic tracking-tighter uppercase">Personalizare Caracter</h2>
              <div className="h-[2px] flex-grow bg-zinc-900"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {caracter.map((item, i) => (
                <div key={i} className="bg-zinc-900/40 border border-zinc-800 p-6 hover:border-cyan-500/50 transition-all group">
                  <div className="text-2xl mb-4 opacity-50 group-hover:opacity-100 transition-opacity">{item.icon}</div>
                  <h3 className="font-black italic text-sm uppercase mb-1 tracking-tight">{item.name}</h3>
                  <p className="text-[10px] text-zinc-500 mb-4 font-medium h-8 leading-tight">{item.desc}</p>
                  <div className="text-cyan-500 font-black text-lg italic tracking-tighter">{item.price}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Sectiune 2: Business & Mafii */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <section>
              <div className="flex items-center gap-4 mb-10">
                <span className="text-cyan-500 font-mono text-xl">02/</span>
                <h2 className="text-2xl font-black italic tracking-tighter uppercase font-mono">Business & Assets</h2>
              </div>
              <div className="space-y-4">
                {business.map((item, i) => (
                  <div key={i} className="flex justify-between items-center p-6 bg-gradient-to-r from-zinc-900/60 to-transparent border-l-2 border-zinc-800 hover:border-cyan-500 transition-all group">
                    <div>
                      <h3 className="font-black italic uppercase text-sm group-hover:text-cyan-400 transition-colors">{item.name}</h3>
                      <p className="text-[10px] text-zinc-500 font-bold uppercase mt-1 italic">{item.desc}</p>
                    </div>
                    <div className="text-right">
                      <span className="block font-black italic text-lg tracking-tighter">{item.price}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-10">
                <span className="text-cyan-500 font-mono text-xl">03/</span>
                <h2 className="text-2xl font-black italic tracking-tighter uppercase">Exclusiv Mafii</h2>
              </div>
              <div className="bg-zinc-900/20 border border-zinc-800 p-2 rounded-sm">
                {mafii.map((item, i) => (
                  <div key={i} className="flex justify-between items-center p-4 hover:bg-white/[0.02] border-b border-zinc-800 last:border-0 group transition-colors">
                    <span className="text-xs font-black italic uppercase tracking-widest text-zinc-400 group-hover:text-white">{item.name}</span>
                    <span className="font-black italic text-cyan-500 text-sm">{item.price}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Footer info & CTA */}
        <div className="mt-32 relative">
          <div className="absolute inset-0 bg-cyan-500/5 blur-3xl rounded-full"></div>
          <div className="relative bg-zinc-900/80 border border-zinc-800 p-12 text-center overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent"></div>
            
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-black italic uppercase tracking-tighter mb-8">Ești gata să devii <span className="text-cyan-500 underline decoration-1 underline-offset-4">LEGENDĂ</span>?</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-10">
                <div className="p-4 border border-zinc-800">🛠️ EXECUȚIE: 24H-72H</div>
                <div className="p-4 border border-zinc-800">🚫 RP BALANCE GUARANTEED</div>
                <div className="p-4 border border-cyan-900/50 bg-cyan-900/10 text-cyan-400 font-black italic tracking-tighter">💎 VIP STATUS INCLUS {">"} 20€</div>
              </div>

              <a href="https://discord.gg/DGZy7azxqm" target="_blank" className="inline-block relative group">
                <div className="absolute -inset-1 bg-cyan-500 blur opacity-20 group-hover:opacity-100 transition duration-1000"></div>
                <button className="relative px-20 py-5 bg-white text-black font-[1000] italic uppercase tracking-widest group-hover:bg-cyan-500 group-hover:text-white transition-all">
                  DESCHIDE TICKET DONAȚII
                </button>
              </a>
              <p className="mt-8 text-[9px] text-zinc-600 font-bold tracking-[0.3em] uppercase">⚡ PHANTOM ROMANIA - JOACĂ RESPONSABIL! ⚡</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
import Link from 'next/link';

export default function MafieShopPage() {
  const pacheteMafie = [
    { 
        id: 1, 
        name: 'PACHET RECRUT', 
        price: '15€ / 75 Lei', 
        items: ['Full Gear (Arme)', 'Vestă Antiglonț x5', 'Ghid Utilizare Meniu'],
        color: 'border-zinc-700'
    },
    { 
        id: 2, 
        name: 'PACHET LIDER', 
        price: '50€ / 250 Lei', 
        items: ['Acces Meniu Gestiune', 'Garderobă Custom', 'Gestiune Garaj Facțiune'],
        color: 'border-red-600',
        popular: true
    },
    { 
        id: 3, 
        name: 'CRAFTING UNLOCK', 
        price: '25€ / 125 Lei', 
        items: ['Producție Droguri', 'Unelte Spargere', 'Materiale Crafting'],
        color: 'border-zinc-700'
    },
    { 
        id: 4, 
        name: 'CONTROL TERITORIAL', 
        price: '30€ / 150 Lei', 
        items: ['Vizualizare Zone Farm', 'Mapping GPS Membri', 'Radar Avansat'],
        color: 'border-zinc-700'
    },
    { 
        id: 5, 
        name: 'CUSTOM SKIN MAFIE', 
        price: '20€ / 100 Lei', 
        items: ['Uniforme Unice', 'Skin-uri Arme Facțiune', 'Logo Custom'],
        color: 'border-zinc-700'
    },
    { 
        id: 6, 
        name: 'FULL SYNDICATE', 
        price: '100€ / 500 Lei', 
        items: ['Tot ce e mai sus', 'Prioritate Ticket', 'Canal Discord Privat'],
        color: 'border-red-900'
    }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Nav & Header */}
        <Link href="/shop" className="text-red-600 font-black italic tracking-tighter hover:text-white transition-colors">
          {"<--"} ÎNAPOI LA CATEGORII
        </Link>

        <div className="mt-10 mb-16 text-center">
          <h1 className="text-6xl font-black italic uppercase tracking-tighter">
            MARKET <span className="text-red-600">ILEGAL</span>
          </h1>
          <p className="text-zinc-500 font-bold uppercase tracking-[0.2em] mt-2">
            Reputația se câștigă, Puterea se cumpără!
          </p>
        </div>

        {/* Grid Produse */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pacheteMafie.map((pachet) => (
            <div key={pachet.id} className={`relative bg-zinc-900/40 border-2 ${pachet.color} p-6 rounded-none transition-all hover:scale-[1.02]`}>
              
              {pachet.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-red-600 text-black px-4 py-1 font-black italic text-xs skew-x-[-15deg]">
                  CEL MAI VÂNDUT
                </div>
              )}

              <h2 className="text-2xl font-black italic tracking-tighter mb-1 uppercase">{pachet.name}</h2>
              <div className="text-red-600 font-black text-xl mb-6 tracking-tighter">{pachet.price}</div>
              
              <ul className="space-y-3 mb-8">
                {pachet.items.map((item, idx) => (
                  <li key={idx} className="text-xs font-bold text-zinc-400 flex items-center italic uppercase">
                    <span className="w-1.5 h-1.5 bg-red-600 mr-3"></span> {item}
                  </li>
                ))}
              </ul>

              <a href="https://discord.gg/DGZy7azxqm" target="_blank" className="block w-full py-3 bg-white text-black text-center font-black italic uppercase tracking-tighter hover:bg-red-600 hover:text-white transition-all">
                CUMPĂRĂ ACUM
              </a>
            </div>
          ))}
        </div>

        {/* Regulament & Info */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-zinc-800 pt-10">
          <div className="bg-zinc-900/20 p-6 border-l-2 border-red-600">
            <h3 className="text-red-600 font-black italic mb-4 uppercase">⚠️ REGULI UTILIZARE:</h3>
            <p className="text-xs text-zinc-500 font-bold leading-relaxed uppercase italic">
              1. Powergaming: Interzisă folosirea cătușelor din față!<br/>
              2. Rob: Jăfuirea fără motiv RP solid se sancționează drastic.
            </p>
          </div>
          <div className="flex flex-col justify-center items-center md:items-end">
            <p className="text-zinc-500 text-[10px] font-black tracking-widest uppercase mb-4">SESIZARE ABUZ:</p>
            <Link href="https://discord.gg/DGZy7azxqm" target="_blank" className="px-10 py-3 border border-zinc-700 font-black italic uppercase hover:bg-zinc-800 transition-all">
              DESCHIDE TICKET
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
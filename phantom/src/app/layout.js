"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import "./globals.css";

export default function RootLayout({ children }) {
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <html lang="ro" className="h-full overflow-hidden">
      <head>
        <title>PHANTOM ROMANIA | OFFICIAL</title>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body className="bg-[#050505] text-white antialiased selection:bg-red-600 selection:text-white h-full flex flex-col overflow-hidden">
        
        {/* --- LOADING SCREEN --- */}
        {loading && (
          <div className="fixed inset-0 z-[999] bg-black flex flex-col items-center justify-center transition-opacity duration-700">
            <div className="relative">
              <div className="w-24 h-24 border-4 border-red-600/20 border-t-red-600 rounded-full animate-spin"></div>
              <img 
                src="/logo.png" 
                alt="Loading" 
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 animate-pulse" 
              />
            </div>
            <h2 className="mt-6 font-black tracking-[0.5em] text-red-600 animate-pulse">PHANTOM RO</h2>
            <div className="mt-2 text-[10px] text-zinc-500 tracking-widest uppercase">Se încarcă infrastructura...</div>
          </div>
        )}

        {/* --- NAVIGATION --- */}
        <nav className="shrink-0 w-full z-[100] border-b border-white/5 bg-black/60 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-4 group cursor-pointer">
              <div className="relative">
                <div className="absolute inset-0 bg-red-600 blur-lg opacity-0 group-hover:opacity-40 transition-opacity"></div>
                <img src="/logo.png" alt="Logo" className="w-10 h-10 relative" />
              </div>
              <span className="font-black text-xl tracking-tighter italic">
                PHANTOM <span className="text-red-600">RO</span>
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-10 text-[11px] font-bold tracking-[0.2em] text-zinc-400">
              <Link href="/" className="hover:text-red-600 transition-colors uppercase">Acasa</Link>
              <Link href="/regulament" className="hover:text-red-600 transition-colors uppercase">Regulament</Link>
              
              <Link href="/staff" className="hover:text-red-600 transition-colors uppercase">Staff</Link>
              
              {/* MODIFICAT PENTRU RUTA /FACTIUNI */}
              <Link href="/factiuni" className="hover:text-red-600 transition-colors uppercase">Facțiuni</Link>
              
              <Link href="/shop" className="text-yellow-500 hover:text-yellow-400 transition-colors uppercase">Shop</Link>
            </div>

            <a 
              href="https://discord.gg/DGZy7azxqm" 
              target="_blank"
              className="bg-red-600 hover:bg-red-700 px-6 py-2 rounded-sm text-[11px] font-black tracking-widest transition-all skew-x-[-15deg] shadow-[0_0_20px_rgba(220,38,38,0.3)]"
            >
              DISCORD
            </a>
          </div>
        </nav>

        {/* --- MAIN CONTENT AREA --- */}
        <div className={`flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar ${(!mounted || loading) ? "opacity-0" : "opacity-100 transition-opacity duration-1000"}`}>
          {children}

          {/* --- FOOTER --- */}
          <footer className="bg-black border-t border-white/5 py-20 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
              <div className="col-span-2">
                <h3 className="text-2xl font-black mb-6">PHANTOM <span className="text-red-600 italic">ROMANIA</span></h3>
                <p className="text-zinc-500 max-w-sm leading-relaxed text-sm">
                  Cel mai avansat proiect de Roleplay din România.
                </p>
              </div>
              <div>
                <h4 className="text-xs font-black tracking-widest text-zinc-300 mb-6 uppercase text-red-600">Informații</h4>
                <ul className="space-y-4 text-sm text-zinc-500 font-medium">
                  <li><Link href="/regulament" className="hover:text-white transition-colors">Regulament Server</Link></li>
                  <li><a href="#" className="hover:text-white transition-colors">Politica Cookies</a></li>
                </ul>
              </div>
            </div>
          </footer>
        </div>

        <style jsx global>{`
          .custom-scrollbar::-webkit-scrollbar { width: 4px; }
          .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
          .custom-scrollbar::-webkit-scrollbar-thumb { background: #dc2626; }
          html, body { height: 100%; margin: 0; padding: 0; }
        `}</style>
      </body>
    </html>
  );
}
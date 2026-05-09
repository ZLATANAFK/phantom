"use client";
import { useState } from 'react';

export default function RegulamentPage() {
  const [tab, setTab] = useState('server');

  const categorii = [
    { id: 'server', icon: 'fa-server', label: 'REGULAMENT SERVER' },
    { id: 'discord', icon: 'fa-brands fa-discord', label: 'REGULAMENT DISCORD' },
    { id: 'mafii', icon: 'fa-skull', label: 'REGULAMENT MAFII' },
    { id: 'politie', icon: 'fa-shield-halved', label: 'REGULAMENT POLIȚIE' },
    { id: 'smurd', icon: 'fa-kit-medical', label: 'REGULAMENT SMURD' },
    { id: 'diicot', icon: 'fa-user-ninja', label: 'REGULAMENT DIICOT' },
    { id: 'mecanici', icon: 'fa-wrench', label: 'REGULAMENT MECANICI' },
  ];

  return (
    <main className="relative bg-[#050505] text-white min-h-screen pt-32 pb-20">
      <section className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-black italic tracking-tighter mb-4 uppercase">
            Codul de <span className="text-red-600 italic">Conduită</span>
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto"></div>
          <p className="mt-6 text-zinc-500 uppercase text-[10px] tracking-[0.5em]">Respectul este fundamentul comunității noastre</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* SIDEBAR NAVIGATION */}
          <div className="lg:col-span-4 space-y-3">
            <div className="p-4 mb-6 bg-zinc-950 border-l-4 border-red-600">
               <span className="text-[10px] font-black tracking-[0.2em] text-zinc-400 uppercase">Selectează categoria de reguli</span>
            </div>
            {categorii.map((c) => (
              <button
                key={c.id}
                onClick={() => setTab(c.id)}
                className={`w-full flex items-center justify-between px-8 py-5 font-black text-xs tracking-widest transition-all skew-x-[-10deg] ${
                  tab === c.id 
                  ? 'bg-red-600 text-white shadow-[0_10px_20px_rgba(220,38,38,0.2)]' 
                  : 'bg-zinc-950 text-zinc-500 border border-white/5 hover:border-red-600/50 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-5 skew-x-[10deg]">
                  <i className={`fas ${c.icon} text-lg ${tab === c.id ? 'text-white' : 'text-red-600'}`}></i>
                  {c.label}
                </div>
                <i className={`fas fa-chevron-right text-[10px] skew-x-[10deg] ${tab === c.id ? 'opacity-100' : 'opacity-0'}`}></i>
              </button>
            ))}
          </div>

          {/* CONTENT VIEWER */}
          <div className="lg:col-span-8 bg-zinc-950 border border-white/5 p-12 relative overflow-hidden min-h-[700px]">
            {/* Background Decoration Icon */}
            <div className="absolute -right-20 -bottom-20 opacity-[0.03] rotate-12 pointer-events-none">
              <i className={`fas ${categorii.find(x => x.id === tab)?.icon} text-[450px]`}></i>
            </div>

            <div className="relative z-10">
              <div className="flex items-center gap-6 mb-12">
                <div className="w-16 h-16 bg-red-600 flex items-center justify-center skew-x-[-15deg]">
                  <i className={`fas ${categorii.find(x => x.id === tab)?.icon} text-2xl text-white skew-x-[15deg]`}></i>
                </div>
                <div>
                  <h3 className="text-3xl font-black italic uppercase tracking-tighter">
                    {categorii.find(x => x.id === tab)?.label}
                  </h3>
                  <p className="text-[10px] font-bold text-red-500 tracking-[0.3em] uppercase mt-1">Sectiunea #RP-{tab.toUpperCase()}</p>
                </div>
              </div>

              <div className="space-y-8 animate-fadeIn text-zinc-300 overflow-y-auto max-h-[800px] pr-4 custom-scrollbar">
                
                {/* --- TAB SERVER --- */}
                {tab === 'server' && (
                  <div className="space-y-8 max-h-[850px] overflow-y-auto pr-4 custom-scrollbar animate-fadeIn text-zinc-300">
                    
                    {/* Header Principal */}
                    <div className="p-6 bg-gradient-to-r from-blue-900/20 to-transparent border-l-4 border-blue-600 rounded-sm">
                      <h2 className="text-2xl font-black text-white tracking-tighter uppercase italic">Regulament Server - PHANTOM</h2>
                      <p className="text-[10px] text-blue-400 font-bold tracking-[0.2em] mt-1">SIMULAREA UNEI VIEȚI REALE ÎNTR-O LUME VIRTUALĂ</p>
                    </div>

                    {/* Sectiunea 1: Termeni de Baza */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-4 bg-zinc-900/50 border border-white/5 rounded-sm">
                        <h4 className="text-blue-500 font-black text-xs mb-2 uppercase">Roleplay (RP)</h4>
                        <p className="text-[11px] leading-relaxed italic">Simularea unei vieți reale într-o viață virtuală. Fiecare om își reprezintă viața cu funcții și calități diferite.</p>
                      </div>
                      <div className="p-4 bg-zinc-900/50 border border-white/5 rounded-sm">
                        <h4 className="text-green-500 font-black text-xs mb-2 uppercase">In Character (IC)</h4>
                        <p className="text-[11px] leading-relaxed italic">Toate acțiunile făcute în joc. Se folosește exclusiv VOICECHAT-ul pentru reprezentare.</p>
                      </div>
                      <div className="p-4 bg-zinc-900/50 border border-white/5 rounded-sm">
                        <h4 className="text-orange-500 font-black text-xs mb-2 uppercase">Out Of Character (OOC)</h4>
                        <p className="text-[11px] leading-relaxed italic">Informații din viața REALĂ. Se folosește doar chat-ul scris (T) sau când permite un Staff.</p>
                      </div>
                    </div>

                    {/* Sectiunea 2: Incalcari Grave */}
                    <div className="space-y-6">
                      <h3 className="text-white font-black text-sm border-b border-white/10 pb-2 uppercase tracking-widest">DEFINIȚII ȘI ÎNCĂLCĂRI</h3>
                      
                      <div className="space-y-4">
                        {/* Fail RP */}
                        <div className="border-l-2 border-red-600 pl-4">
                          <h5 className="text-red-500 font-bold text-xs uppercase">Fail Roleplay (FRP)</h5>
                          <p className="text-xs mt-1">Eșuarea în a face un RP corect sau nerealist. <span className="text-white italic">Ex: Accident frontal, te dai jos și omori persoana imediat fără motiv.</span></p>
                        </div>

                        {/* Meta Gaming */}
                        <div className="border-l-2 border-purple-600 pl-4">
                          <h5 className="text-purple-500 font-bold text-xs uppercase">Meta Gaming (MG)</h5>
                          <p className="text-xs mt-1">Folosirea informațiilor OOC în situații IC. <span className="text-white italic">Ex: Vorbitul pe Discord în loc de stație la jaf sau folosirea numelui de deasupra capului.</span></p>
                        </div>

                        {/* Power Gaming */}
                        <div className="border-l-2 border-yellow-600 pl-4">
                          <h5 className="text-yellow-500 font-bold text-xs uppercase">Power Gaming (PG)</h5>
                          <p className="text-xs mt-1">Acțiuni supraomenești sau fără a oferi șanse egale. <span className="text-white italic">Ex: Împins un TIR singur, mers pe munte cu Bugatti la 150km/h.</span></p>
                        </div>

                        {/* No-Fear */}
                        <div className="border-l-2 border-orange-600 pl-4">
                          <h5 className="text-orange-500 font-bold text-xs uppercase">No-Fear Roleplay (NF) & Cop Fear (CF)</h5>
                          <p className="text-xs mt-1 italic">Lipsa fricii de moarte sau de autorități. Trebuie să ai un comportament civilizat față de Poliție (99% nu ați comenta în realitate).</p>
                        </div>
                      </div>
                    </div>

                    {/* Tabel Termeni Rapizi */}
                    <div className="bg-zinc-900 border border-white/5 p-4 rounded-sm">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-[10px] uppercase font-bold">
                        <div className="text-zinc-500">DM: <span className="text-white">Deathmatch</span></div>
                        <div className="text-zinc-500">VDM: <span className="text-white">Vehicle DM</span></div>
                        <div className="text-zinc-500">RDM: <span className="text-white">Random DM</span></div>
                        <div className="text-zinc-500">RK: <span className="text-white">Revenge Kill</span></div>
                        <div className="text-zinc-500">NJ: <span className="text-white">Ninja Jack</span></div>
                        <div className="text-zinc-500">CB: <span className="text-white">Cop Baiting</span></div>
                        <div className="text-zinc-500">OS: <span className="text-white">Olympic Swim</span></div>
                        <div className="text-zinc-500">CR: <span className="text-white">Chicken Run</span></div>
                      </div>
                    </div>

                    {/* Sectiunea 3: Reguli Specifice */}
                    <div className="space-y-6">
                      <div className="p-4 bg-red-900/10 border border-red-900/30">
                        <h4 className="text-red-500 font-black text-xs uppercase mb-2 italic">KILL & ROB / DROP & KILL</h4>
                        <p className="text-[11px] leading-relaxed">Este INTERZIS să jefuiești și apoi să omori (sau invers), decât dacă victima îți pune viața în pericol după jaf. De asemenea, nu poți forța pe cineva să arunce tot și apoi să îl execuți.</p>
                      </div>

                      <div className="p-4 bg-blue-900/10 border border-blue-900/30">
                        <h4 className="text-blue-500 font-black text-xs uppercase mb-2 italic">Character Kill (CK)</h4>
                        <p className="text-[11px] leading-relaxed">Resetarea personajului (buletin, haine, amintiri). Obligatoriu la părăsirea unei mafii sau la acumularea de peste 350+ luni de jail. Dovada video trebuie păstrată 24h.</p>
                      </div>
                    </div>

                    {/* Sectiunea 4: Interdictii Rapiri si Jafuri */}
                    <div className="space-y-4">
                      <h4 className="text-white font-black text-sm uppercase tracking-widest italic">INTERDICȚII RAPIRI & JAFURI</h4>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-[11px] list-disc pl-4 opacity-80">
                        <li>Nu răpiți de unul singur la volan (Fail RP).</li>
                        <li>Nu jefuiți/răpiți persoanele la Job-uri Legale.</li>
                        <li>Interzis jaf/răpire sub 25 ore jucate.</li>
                        <li>Nu răpiți Medici! (Interzis total).</li>
                        <li>Nu umiliți victima (pus să cânte/danseze).</li>
                        <li>Limită maximă jaf/RP: 5.000.000$.</li>
                        <li>Interzis jaf fără ostatic!</li>
                        <li>Ilegalități în public doar între 20:00 - 08:00 (cu mască).</li>
                      </ul>
                    </div>

                    {/* Sectiunea 5: Combaterea Toxicitatii */}
                    <div className="p-5 border border-white/10 rounded-sm space-y-4">
                      <h4 className="text-white font-black text-xs uppercase italic tracking-widest text-center">ZONA TOLERANȚĂ ZERO</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[10px]">
                        <div className="bg-black/40 p-3 border border-red-500/20">
                          <span className="text-red-500 font-black uppercase tracking-tighter">BOMBARDIER:</span> Interzis omorul din motive banale (ex: că ți-a zis "bă"). Interzis scandalul fără interacțiune prealabilă.
                        </div>
                        <div className="bg-black/40 p-3 border border-pink-500/20">
                          <span className="text-pink-500 font-black uppercase tracking-tighter">FETE:</span> Comportament civilizat obligatoriu. Dacă fata cere oprirea RP-ului, ești OBLIGAT să închei imediat și politicos.
                        </div>
                        <div className="bg-black/40 p-3 border border-purple-500/20">
                          <span className="text-purple-500 font-black uppercase tracking-tighter">STREAM-SNIPE:</span> BAN DIRECT. Nu urmăriți streamerii pentru a le strica RP-ul sau a-i jefui.
                        </div>
                        <div className="bg-black/40 p-3 border border-green-500/20">
                          <span className="text-green-500 font-black uppercase tracking-tighter">AFACERI ILEGALE:</span> Plățile OOC pentru bunuri IC (bani reali) = BAN PERMANENT + BLACKLIST.
                        </div>
                      </div>
                    </div>

                    {/* Sectiunea 6: Bug Abuse si Hack */}
                    <div className="space-y-4">
                      <div className="flex gap-4">
                        <div className="flex-1 p-4 bg-zinc-900 border border-red-600/20">
                          <p className="text-white font-black text-xs uppercase mb-1">Hack / Moduri</p>
                          <p className="text-[10px]">Tracers, No-Props, FOV Mod = BAN 14z / PERMANENT. Orice soft de trișare = BAN fără drept de plată.</p>
                        </div>
                        <div className="flex-1 p-4 bg-zinc-900 border border-yellow-600/20">
                          <p className="text-white font-black text-xs uppercase mb-1">Bug Abuse</p>
                          <p className="text-[10px]">Raportarea bug-urilor este OBLIGATORIE. Divulgarea sau folosirea lor = BAN Permanent.</p>
                        </div>
                      </div>
                    </div>

                    {/* Footer / Tickete */}
                    <div className="mt-8 space-y-4 opacity-60">
                      <div className="text-[10px] bg-white/5 p-3 italic">
                        <span className="text-white font-bold">TICKET IN RP:</span> Interzis să faci ticket în timpul acțiunii. Se face doar după respawn/finalizare. Ticketele inutile (cerut mașini, revive de la mâncare) se sancționează cu 50 CP.
                      </div>
                      <p className="text-center text-[11px] font-black tracking-widest uppercase italic">
                        RECOMANDARE: CITIȚI REGULAMENTUL SĂPTĂMÂNAL. FONDATORII POT MODIFICA REGULILE FĂRĂ PREAVIZ.
                      </p>
                      <div className="text-[9px] text-center uppercase tracking-[0.4em] pt-4">
                        © PHANTOM RO COMMUNITY - ALL RIGHTS RESERVED
                      </div>
                    </div>

                  </div>
                )}

                {/* --- TAB DISCORD --- */}
                {tab === 'discord' && (
                  <div className="space-y-8 max-h-[850px] overflow-y-auto pr-4 custom-scrollbar animate-fadeIn">
                    
                    {/* Header Important */}
                    <div className="p-4 bg-indigo-600/10 border border-indigo-600/30 rounded-sm italic text-xs leading-relaxed uppercase text-white">
                      <span className="text-indigo-400 font-black">IMPORTANT:</span> REGULAMENTUL DISCORD AL COMUNITĂȚII PHANTOM TREBUIE RESPECTAT PENTRU A NU FI SANCȚIONAT! CONTACTAȚI UN MEMBRU STAFF SAU DESCHIDEȚI UN TICKET PENTRU NELĂMURIRI. SE RECOMANDĂ CITIREA PERIODICĂ.
                    </div>

                    {/* I. REGULI DE COMPORTAMENT */}
                    <div className="space-y-4">
                      <h4 className="text-white font-black flex items-center gap-2 tracking-widest text-sm uppercase">
                        <span className="w-2 h-2 bg-indigo-600"></span> I. REGULI DE COMPORTAMENT (1.1 - 3.0)
                      </h4>
                      <div className="grid grid-cols-1 gap-2 text-sm text-zinc-300 border-l border-white/10 pl-4">
                        <p>• <span className="text-white">1.1</span> - Fii respectuos cu toți membrii și evită conflictele.</p>
                        <p>• <span className="text-white">1.2</span> - Interzis limbajul vulgar, jignitor sau agresiv.</p>
                        <p>• <span className="text-white">1.3</span> - Evită glumele cu tente interzise.</p>
                        <p>• <span className="text-white">1.4</span> - Nu răspândi zvonuri sau informații false.</p>
                        <p>• <span className="text-white">1.5</span> - Nu vorbi în numele altora fără permisiune.</p>
                        <p>• <span className="text-red-500 font-bold">1.6</span> - <span className="uppercase underline">Toxicitatea:</span> Orice formă se sancționează drastic.</p>
                        <p>• <span className="text-white">1.7</span> - Evită comparațiile între membrii comunității.</p>
                        <p>• <span className="text-white">1.8</span> - "Era doar o glumă" nu este o scuză validă.</p>
                        <p>• <span className="text-white">1.9</span> - Tentativa de a minți staff-ul se sancționează.</p>
                        <p>• <span className="text-red-500 font-bold">2.0</span> - Hărțuirea sub orice formă este strict interzisă.</p>
                        <p>• <span className="text-white">2.3</span> - Nu cere informații personale (vârstă, locație, poze etc.).</p>
                        <p>• <span className="text-red-600 font-black">2.6</span> - Discriminarea (rasială, sexuală, religioasă) este <span className="underline">INTERZISĂ</span>.</p>
                        <p>• <span className="text-white">3.0</span> - Nu insulta un membru pentru că a greșit.</p>
                      </div>
                    </div>

                    {/* II. REGULI DE CONTINUT */}
                    <div className="space-y-4">
                      <h4 className="text-white font-black flex items-center gap-2 tracking-widest text-sm uppercase">
                        <span className="w-2 h-2 bg-indigo-600"></span> II. REGULI DE CONȚINUT (3.1 - 4.0)
                      </h4>
                      <ul className="space-y-2 text-xs text-zinc-400 list-none border-l border-white/5 pl-4">
                        <li>• <span className="text-white">3.1</span> - Conținutul trebuie să fie adecvat tuturor vârstelor.</li>
                        <li>• <span className="text-white">3.2</span> - Postează relevant pe canalele dedicate (Media, Video-IC).</li>
                        <li>• <span className="text-white">3.4</span> - Fără spam de imagini, texte sau reacții.</li>
                        <li>• <span className="text-orange-500 font-bold underline">3.5</span> - Interzis conținutul AI care imită persoane de pe server.</li>
                        <li>• <span className="text-red-500">3.7 / 3.8</span> - Interzise link-urile/pozele către alte comunități.</li>
                        <li>• <span className="text-red-600 font-black">3.9</span> - Fără conținut NSFW, violent sau care încalcă TOS Discord.</li>
                      </ul>
                    </div>

                    {/* III. CANALE TEXT SI VOICE */}
                    <div className="space-y-4">
                      <h4 className="text-white font-black flex items-center gap-2 tracking-widest text-sm uppercase">
                        <span className="w-2 h-2 bg-indigo-600"></span> III. TEXT ȘI VOICE (4.1 - 6.0)
                      </h4>
                      <div className="p-3 bg-zinc-900/50 border border-white/5 rounded-sm space-y-2 text-xs text-zinc-400">
                        <p>• <span className="text-white font-bold">4.2</span> - Evită ping-urile multiple către persoane sau staff.</p>
                        <p>• <span className="text-white font-bold">4.5</span> - Fără publicitate în DM către membrii comunității.</p>
                        <p>• <span className="text-white font-bold underline italic">4.9 - CAPS-LOCK:</span> Nu folosiți CAPS-LOCK abuziv.</p>
                        <p>• <span className="text-red-500 font-bold">5.1</span> - Nu discutați sancțiuni în public (Folosiți Ticket).</p>
                        <p>• <span className="text-white font-bold italic">5.6 - Înregistrare:</span> Interzisă fără acordul celor prezenți.</p>
                        <p>• <span className="text-white font-bold">6.0</span> - Nu aduceți teme personale sau certuri în voice public.</p>
                      </div>
                    </div>

                    {/* IV. USERNAME / STATUS */}
                    <div className="space-y-4">
                      <h4 className="text-white font-black flex items-center gap-2 tracking-widest text-sm uppercase">
                        <span className="w-2 h-2 bg-indigo-600"></span> IV. IDENTITATE (6.1 - 8.0)
                      </h4>
                      <div className="p-4 border border-yellow-600/20 bg-yellow-600/5 rounded-sm text-[10px] text-yellow-500 italic mb-2">
                        IMPORTANT: Staff-ul își rezervă dreptul de a schimba nickname-ul oricui încalcă regulile.
                      </div>
                      <ul className="space-y-2 text-xs text-zinc-300 list-none pl-4 border-l border-white/10">
                        <li>• <span className="text-white">6.3</span> - Fără nickname-uri care imită staff-ul sau alți useri.</li>
                        <li>• <span className="text-red-500">6.5</span> - Interzise simbolurile rasiste, naziste sau fasciste în nume.</li>
                        <li>• <span className="text-white">6.9</span> - Interzise avatarele cu nuditate sau conținut sexualizat.</li>
                        <li>• <span className="text-white">7.5</span> - Interzise link-urile către alte servere în status.</li>
                        <li>• <span className="text-red-500 font-black">7.8 / 7.9</span> - Interzise statusurile care jignesc Staff-ul sau Fondatorii.</li>
                      </ul>
                    </div>

                    {/* V. ALTE REGULI SI SANCTIUNI */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                      <div className="p-4 bg-zinc-900 border border-white/5 rounded-sm">
                        <p className="text-indigo-400 font-black text-xs mb-3 uppercase tracking-widest">SANCȚIUNI POSIBILE</p>
                        <ul className="text-[11px] space-y-1 text-zinc-400 font-bold uppercase">
                          <li className="text-red-600">• BAN TEMPORAR / PERMANENT</li>
                          <li className="text-orange-500">• TIMEOUT (1-7 ZILE)</li>
                          <li>• KICK / WARN</li>
                          <li>• VOICE MUTE / RESTRICTII</li>
                          <li>• SCOATERE DE GRAD</li>
                        </ul>
                      </div>
                      <div className="p-4 bg-zinc-900 border border-white/5 rounded-sm">
                        <p className="text-indigo-400 font-black text-xs mb-3 uppercase tracking-widest">FINAL</p>
                        <p className="text-[10px] text-zinc-500 leading-relaxed italic">
                          REGULAMENTUL POATE SUFERI MODIFICĂRI. MULTUMIM PENTRU SUSȚINERE!
                          <br /><br />
                          <span className="text-white">ADMINISTRAȚIA PHANTOM</span>
                        </p>
                      </div>
                    </div>

                    <div className="text-[10px] opacity-50 uppercase tracking-widest text-center mt-10 italic">
                      © ALL RIGHTS RESERVED - PHANTOM COMMUNITY
                    </div>
                  </div>
                )}

                {/* --- TAB MAFII --- */}
                {tab === 'mafii' && (
                  <div className="space-y-8 max-h-[850px] overflow-y-auto pr-4 custom-scrollbar animate-fadeIn">
                    
                    {/* Header Avertisment Mafii */}
                    <div className="p-4 bg-red-600/10 border border-red-600/30 rounded-sm italic text-xs leading-relaxed uppercase text-white">
                      ACEST REGULAMENT STABILEȘTE NORMELE DE CONDUITĂ ȘI LIMITELE DE ACȚIUNE PENTRU TOATE GRUPĂRILE INFRACȚIONALE. 
                      NERESPECTAREA SE SANCȚIONEAZĂ CU <span className="text-red-500 font-black underline">FACTION WARN (FW), DISMANTLE (ȘTERGEREA FAMILIEI) SAU BAN!</span> 
                      FIECARE FACTION WARN (FW) EXPIRĂ ÎN 14 ZILE.
                    </div>

                    {/* Sectiunea 1: Regulament General Mafii */}
                    <div className="space-y-4">
                      <h4 className="text-white font-black flex items-center gap-2 tracking-widest text-sm uppercase">
                        <span className="w-2 h-2 bg-red-600"></span> REGULAMENT GENERAL MAFII / ILEGALE
                      </h4>
                      <ul className="space-y-3 text-sm list-none border-l border-white/10 pl-4 text-zinc-300">
                        <li>• Membrii mafiilor sunt obligați să aibă un comportament care să reflecte statutul de infractor serios, nu de huligan!</li>
                        <li>• <span className="text-red-500 font-bold uppercase underline">STRICT INTERZIS:</span> Deathmatch-ul (DM) aiurea pe civili sau pe membrii facțiunilor legale.</li>
                        <li>• În timpul unui jaf, liderul grupării este direct responsabil de viața ostaticilor și de negocieri.</li>
                        <li>• Este interzis să folosiți mașini de tip <span className="text-white font-bold">"Supercar"</span> la acțiuni ilegale unde terenul nu permite (ex: munte, pădure).</li>
                        <li>• Orice formă de <span className="italic">"Meta-Gaming"</span> sau <span className="italic">"Power-Gaming"</span> duce la ( <span className="text-white font-black">OUT + BLACKLIST</span> ).</li>
                        <li>• Războaiele între mafii (Turf-uri) se poartă doar în zonele stabilite sau cu aprobarea staff-ului.</li>
                        <li>• <span className="text-red-500 font-bold uppercase">STRICT INTERZISĂ:</span> Tabăra (Camping) la sediul altor mafii sau la punctele de spawn legale.</li>
                        <li>• Utilizarea programelor de tip <span className="text-red-600 font-black italic underline">"Cheat"</span> sau profitarea de bug-uri = ( <span className="text-white font-black uppercase underline">BAN PERMANENT</span> ).</li>
                        <li>• Trădarea familiei se pedepsește prin <span className="text-red-500 font-bold italic underline">Character Kill (CK)</span>.</li>
                        <li>• Nu aveți voie să jefuiți jucătorii care au sub <span className="text-white font-bold">5 ore jucate</span> pe server.</li>
                        <li>• Păstrați o atitudine discretă în public; expunerea inutilă a armelor atrage autoritățile!</li>
                        <li>• Prioritatea trebuie să fie întotdeauna <span className="text-white font-black uppercase">Roleplay-ul</span>, nu frag-urile.</li>
                      </ul>
                    </div>

                    {/* Sectiunea 2: Adaugari Regulament Mafii */}
                    <div className="space-y-4">
                      <h4 className="text-white font-black flex items-center gap-2 tracking-widest text-sm uppercase">
                        <span className="w-2 h-2 bg-red-600"></span> ADĂUGAȚI REGULAMENT MAFII / ILEGALE
                      </h4>
                      <div className="grid grid-cols-1 gap-3 text-xs text-zinc-400">
                        <div className="p-3 bg-zinc-900/50 border border-white/5 rounded-sm space-y-2">
                          <p>• <span className="text-white font-bold">&gt; Răpirea civililor/staff-ului:</span> Doar cu motiv RP bine întemeiat. Răpirea pentru distracție se sancționează dur.</p>
                          <p>• <span className="text-white font-bold">&gt; Regula de Fear-RP:</span> Dacă ești înconjurat de 5 polițiști, <span className="italic">EȘTI OBLIGAT</span> să pui mâinile sus. ( <span className="text-red-500 font-black">RISI OUT</span> ).</p>
                          <p>• <span className="text-white font-bold">&gt; Utilizarea stației (Radio):</span> Interzisă folosirea stației în timp ce sunteți încătușați sau morți.</p>
                          <p>• <span className="text-white font-bold">&gt; Intervenția terților:</span> O a treia mafie NU are voie să intervină într-un conflict fără alianță oficială.</p>
                          <p>• <span className="text-white font-bold">&gt; Echipamentul ilegal:</span> Interzis să vindeți arme sau droguri în <span className="text-green-500 font-bold uppercase underline">ZONE VERZI</span>.</p>
                          <p>• <span className="text-white font-bold">&gt; Regula de "Revenire":</span> Dacă ai fost omorât, NU ai voie să te întorci la locație timp de <span className="text-white font-bold">30 de minute</span>.</p>
                          <p>• <span className="text-white font-bold">&gt; Asaltul sediilor legale:</span> Atacarea secției sau a spitalului permisă DOAR cu aprobarea Administratorului.</p>
                        </div>
                      </div>
                    </div>

                    {/* --- GHID JAFURI SI OSTATICI --- */}
                    <hr className="border-white/5" />

                    <div className="p-4 bg-orange-600/10 border border-orange-600/30 rounded-sm italic text-xs leading-relaxed uppercase text-white">
                      ACEST GHID REGLEMENTEAZĂ TOATE ACȚIUNILE ILEGALE DE TIP JAF. VIAȚA OSTATICULUI ESTE PRIORITATEA NR. 1! 
                      ORICE ABUZ DE TIP "OSTATIC DE FAȚADĂ" SE PEDEPSEȘTE CU <span className="text-orange-500 font-black underline">FACTION WARN (FW)!</span>
                    </div>

                    <div className="space-y-4">
                      <h4 className="text-white font-black flex items-center gap-2 tracking-widest text-sm uppercase">
                        <span className="w-2 h-2 bg-orange-600"></span> GHID OPERAȚIONAL JAFURI ȘI OSTATICI
                      </h4>
                      <ul className="space-y-3 text-sm list-none border-l border-white/10 pl-4 text-zinc-300">
                        <li>• Este <span className="text-red-500 font-black uppercase">STRICT INTERZISĂ</span> deschiderea focului fără o negociere prealabilă.</li>
                        <li>• Viața ostaticului trebuie protejată cu orice preț până la finalizarea negocierilor.</li>
                        <li>• Interzisă folosirea de arme automate la jafurile mici (Magazin/ATM).</li>
                        <li>• Orice tentativă de a părăsi locația cu ostaticul după "Liberă trecere" duce la ( <span className="text-white font-black underline uppercase">OUT + FW</span> ).</li>
                        <li>• Poliția este obligată să someze de <span className="text-white font-bold underline">3 ori</span> înainte de asalt.</li>
                        <li>• Forțele de ordine nu pot folosi țepi sau manevre PIT până la prima intersecție majoră.</li>
                        <li>• Dacă un ostatic este executat, Poliția are dreptul legal de a asalta locația <span className="text-red-500 font-black underline">IMEDIAT</span>.</li>
                        <li>• Jefuirea ATM-urilor: Dacă Poliția nu ajunge în 5 minute, zona trebuie părăsită obligatoriu.</li>
                      </ul>
                    </div>

                    {/* Sectiunea Limite Operationale */}
                    <div className="space-y-4">
                      <h4 className="text-white font-black flex items-center gap-2 tracking-widest text-sm uppercase">
                        <span className="w-2 h-2 bg-orange-600"></span> ADĂUGAȚI ȘI LIMITE OPERAȚIONALE
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                        <div className="p-3 bg-zinc-900 border border-white/5 rounded-sm">
                          <p className="text-blue-400 font-black mb-2 tracking-tighter">LIMITE JAFURI</p>
                          <p>• <span className="text-white font-bold">Magazin (24-7):</span> 2 Polițiști | 2 Infractori</p>
                          <p>• <span className="text-white font-bold">ATM:</span> 2 Polițiști | 2 Infractori (Hit and Run)</p>
                          <p>• <span className="text-white font-bold">Bijuterie:</span> 5 Polițiști | 4 Infractori (1 ostatic oblig.)</p>
                          <p>• <span className="text-white font-bold">Bancă:</span> 6-8 Polițiști | 6 Infractori (2 ostatici oblig.)</p>
                        </div>
                        <div className="p-3 bg-zinc-900 border border-white/5 rounded-sm">
                          <p className="text-green-400 font-black mb-2 tracking-tighter">RĂSCUMPĂRĂRI MAXIME</p>
                          <p>• <span className="text-white font-bold">Civil:</span> $5.000.000 - $10.000.000</p>
                          <p>• <span className="text-white font-bold">Polițist/Medic:</span> $15.000.000</p>
                          <p>• <span className="text-white font-bold">Lider/Staff:</span> $25.000.000</p>
                        </div>
                      </div>
                    </div>

                    <div className="text-[10px] opacity-50 uppercase tracking-widest text-center mt-10 italic">
                      © PHANTOM RO - DEPARTAMENTUL ILEGAL / MAFII
                    </div>
                  </div>
                )}

                {/* --- TAB POLITIE --- */}
                {tab === 'politie' && (
                  <div className="space-y-8 max-h-[850px] overflow-y-auto pr-4 custom-scrollbar animate-fadeIn">
                    
                    {/* Header Avertisment */}
                    <div className="p-4 bg-red-600/10 border border-red-600/30 rounded-sm italic text-xs leading-relaxed uppercase text-white">
                      ACEST REGULAMENT STABILEȘTE NORMELE DE CONDUITĂ, PROCEDURILE OPERAȚIONALE ȘI RESPONSABILITĂȚILE MEMBRILOR POLIȚIEI PHANTOM. FIECARE GREȘEALĂ SAU NERESPECTAREA UNEI REGULI ADUCE SANCȚIUNEA DE FACTION WARN (FW)! LA 3/3 FACTION WARN VEȚI FI EXCLUȘI DIN DEPARTAMENTUL DE POLIȚIE PHANTOM! FIECARE FACTION WARN (FW) EXPIRĂ ÎN 14 ZILE.
                    </div>

                    {/* Sectiunea 1: Regulament General */}
                    <div className="space-y-4">
                      <h4 className="text-white font-black flex items-center gap-2 tracking-widest text-sm uppercase">
                        <span className="w-2 h-2 bg-blue-600"></span> REGULAMENT GENERAL POLIȚIA PHANTOM
                      </h4>
                      <ul className="space-y-3 text-sm list-none border-l border-white/10 pl-4 text-zinc-300">
                        <li>• Membrii POLIȚIEI PHANTOM sunt obligați să se conformeze cu ordinele și indicațiile coordonatorului!</li>
                        <li>• La întrebarea <span className="text-white font-bold">"Ați citit regulamentul POLIȚIEI?"</span> veți răspunde cu <span className="text-red-500 font-black italic">"politianr1"</span>!</li>
                        <li>• Limita de jail pe care o puteți da este de <span className="text-white font-bold">120 de luni (2 ORE)</span> - (1 LUNĂ = 1 MINUT).</li>
                        <li>• <span className="text-red-600 font-black uppercase underline">STRICT INTERZIS:</span> Luarea echipamentului și folosirea acestuia sau a obiectelor confiscate în scopuri PERSONALE! ( <span className="text-white font-bold">OUT + BLACKLIST</span> ).</li>
                        <li>• Uciderea suspectului este <span className="text-red-500 font-bold uppercase">STRICT INTERZISĂ</span>, acesta trebuie prins în VIAȚĂ! (Excepție: cazuri extreme).</li>
                        <li>• Respectați cetățenii și colegii, urmând regulamentele interne ale orașului și ale facțiunilor guvernamentale.</li>
                        <li>• Orice formă de corupție este strict ilegală și se sancționează cu ( <span className="text-white font-bold uppercase underline">OUT + BLACKLIST</span> ).</li>
                        <li>• Membrii sunt obligați să se prezinte <span className="italic">(Grad + Sector + Nume)</span> la orice intervenție (Excepție: cazuri extreme).</li>
                        <li>• Nu aveți voie să folosiți vehiculele din dotările POLIȚIEI PHANTOM în scopuri PERSONALE.</li>
                        <li>• Toți membrii sunt obligați să aibă un microfon decent pentru o comunicare optimă.</li>
                        <li>• Confiscarea ARMELOR se face cu ghiozdanul din dotare, iar obiectele se duc în locul special amenajat.</li>
                        <li>• În cazul JAFURILOR, veți fi coordonați obligatoriu de membrii cu un rang mai ridicat.</li>
                        <li>• Respectul între colegi este prioritar. Reclamațiile se fac doar pe baza unor dovezi clare.</li>
                        <li>• În cazul unei reclamații împotriva voastră, aveți dreptul de a prezenta contra-dovezi.</li>
                        <li>• Mandatul de percheziție se emite de un rang de <span className="text-blue-400 font-bold underline">Inspector</span> (sau rang mic cu permisiune Chestor).</li>
                        <li>• Când porți UNIFORMA ești la serviciu; fără uniformă ești civil și NU ai voie să faci pe polițistul!</li>
                        <li>• Sunt obligatorii aptitudinile peste medie de tras și un Roleplay calitativ și serios.</li>
                        <li>• <span className="text-red-500 font-black italic underline uppercase">IMPORTANT:</span> Polițiștilor le este INTERZIS să intre peste jefuitori dacă aceștia au minim un ostatic în viață.</li>
                      </ul>
                    </div>

                    {/* Sectiunea 2: Adaugari Operationale */}
                    <div className="space-y-4">
                      <h4 className="text-white font-black flex items-center gap-2 tracking-widest text-sm uppercase">
                        <span className="w-2 h-2 bg-blue-600"></span> ADĂUGAȚI ȘI OBLIGAȚII OPERAȚIONALE
                      </h4>
                      <ul className="space-y-2 text-xs text-zinc-400 list-none border-l border-white/5 pl-4">
                        <li><span className="text-white font-bold">&gt; Investigații:</span> Nu aveți voie să interveniți peste alte investigații fără permisiunea unui rang superior.</li>
                        <li><span className="text-white font-bold">&gt; Echipament Off-Duty:</span> Este interzis să aveți armele din dotare asupra voastră când sunteți în afara serviciului.</li>
                        <li><span className="text-white font-bold">&gt; Amenzi:</span> Sumele trebuie să respecte strict Codul Penal; nu se acordă sume arbitrare.</li>
                        <li><span className="text-white font-bold">&gt; Încarcerare:</span> Închiderea unui jucător se face obligatoriu la cea mai apropiată secție de zona sa.</li>
                        <li><span className="text-white font-bold">&gt; Vehicule:</span> Solicitarea vehiculelor rapide se face doar cu permisiunea unui rang mare.</li>
                        <li><span className="text-white font-bold">&gt; Garare:</span> Aveți obligația să lăsați vehiculele în secție înainte de a vă deconecta de pe server.</li>
                        <li><span className="text-white font-bold">&gt; Obiecte ilegale:</span> Mutarea obiectelor confiscate se face doar cu permisiunea unui rang superior.</li>
                        <li><span className="text-white font-bold">&gt; Codul Penal:</span> Trebuie respectat în totalitate. Avertismentul verbal se dă doar dacă făptașul își asumă greșeala.</li>
                        <li><span className="text-white font-bold">&gt; Misiuni Speciale:</span> Aveți obligația de a vă prezenta la patrule speciale organizate atunci când sunteți chemați.</li>
                        <li><span className="text-white font-bold">&gt; Întăriri:</span> Aveți opțiunea de a chema întăriri (Backup) în cazuri speciale sau periculoase.</li>
                        <li><span className="text-white font-bold">&gt; Zone Rău Famate:</span> Nu aveți voie să patrulați zonele rău famate fără permisiunea explicită a unui superior.</li>
                        <li><span className="text-white font-bold underline italic">&gt; Protecție Newbie:</span> Nu aveți voie să acordați amendă de licență (permis) unui jucător care are sub 10 ore jucate.</li>
                      </ul>
                    </div>

                    {/* Footer Info Politie */}
                    <div className="p-4 bg-zinc-900 border border-white/5 text-[11px] text-zinc-400 italic uppercase">
                      IMPORTANT: REGULAMENTUL ESTE PROVIZORIU ȘI VA FI ACTUALIZAT PERIODIC. SE RECOMANDĂ CITIREA SĂPTĂMÂNALĂ! ORICE TENTATIVĂ DE ÎNCĂLCARE A ACESTOR NORME VA FI SANCȚIONATĂ CONFORM IERARHIEI.
                    </div>

                    <div className="text-[10px] opacity-50 uppercase tracking-widest text-center mt-10 italic">
                      © PHANTOM RO - DEPARTAMENTUL DE POLIȚIE
                    </div>
                  </div>
                )}

                {/* --- TAB SMURD --- */}
                {tab === 'smurd' && (
                  <div className="space-y-8 max-h-[850px] overflow-y-auto pr-4 custom-scrollbar">
                    
                    {/* Header Avertisment */}
                    <div className="p-4 bg-red-600/10 border border-red-600/30 rounded-sm italic text-xs leading-relaxed uppercase text-white">
                      ACEST REGULAMENT STABILEȘTE NORMELE DE CONDUITĂ, PROCEDURILE OPERAȚIONALE ȘI RESPONSABILITĂȚILE MEMBRILOR SMURD PHANTOM. 
                      <br /><br />
                      <span className="text-red-500 font-black underline">
                        FIECARE GREȘEALĂ SAU NERESPECTAREA UNEI REGULI ADUCE SANCȚIUNEA DE FACTION WARN (FW)! 
                        LA 3/3 FACTION WARN VEȚI FI EXCLUȘI DIN DEPARTAMENTUL DE SMURD PHANTOM! 
                        FIECARE FACTION WARN (FW) EXPIRĂ ÎN 14 ZILE.
                      </span>
                    </div>

                    {/* Sectiunea 1: Ghid Operational */}
                    <div className="space-y-4">
                      <h4 className="text-white font-black flex items-center gap-2 tracking-widest text-sm uppercase">
                        <span className="w-2 h-2 bg-red-600"></span> GHID OPERAȚIONAL SMURD PHANTOM
                      </h4>
                      <ul className="space-y-3 text-sm list-none border-l border-white/10 pl-4 text-zinc-300">
                        <li>• <span className="text-white font-bold underline">Comportament:</span> Respectul între colegi este prioritar. Orice problemă de comportament se raportează pe baza unor dovezi clare.</li>
                        <li>• Angajații din cadrul medical au dreptul să refuze un apel doar din motive <span className="text-white font-bold">FOARTE BINE</span> întemeiate.</li>
                        <li>• Respectați cetățenii orașului și colegii, urmând regulamentele interne și ale facțiunilor guvernamentale.</li>
                        <li>• Toți membrii SMURD PHANTOM sunt obligați să dețină un microfon decent pentru o comunicare optimă.</li>
                        <li>• <span className="text-red-500 font-bold uppercase underline">STRICT INTERZIS:</span> Folosirea vehiculelor din dotarea SMURD în SCOPURI PERSONALE.</li>
                        <li>• Este interzis să practicați orice alt job (legal sau ilegal) în timp ce sunteți <span className="text-green-500 font-bold uppercase underline">ON-Duty</span>.</li>
                        <li>• Intervențiile medicale se vor efectua <span className="text-white font-bold uppercase">EXCLUSIV</span> în urma apelurilor primite de la cetățeni.</li>
                        <li>• <span className="text-yellow-500 font-bold">Siguranță:</span> Dacă la un apel se aud focuri de armă, sunteți <span className="text-white font-bold uppercase underline">OBLIGAȚI</span> să vă îndepărtați până la încetarea oricărui pericol.</li>
                        <li>• <span className="text-red-600 font-black uppercase underline">STRICT INTERZIS:</span> Ca angajații spitalului să dețină arme albe sau de foc în timp ce sunt ON-Duty.</li>
                      </ul>
                    </div>

                    <div className="text-[10px] opacity-50 uppercase tracking-widest text-center mt-10 italic">
                      © PHANTOM RO - DEPARTAMENTUL MEDICAL SMURD
                    </div>
                  </div>
                )}

                {/* --- TAB DIICOT --- */}
                {tab === 'diicot' && (
                  <div className="space-y-8 max-h-[850px] overflow-y-auto pr-4 custom-scrollbar">
                    
                    <div className="p-4 bg-red-600/10 border border-red-600/30 rounded-sm italic text-xs leading-relaxed uppercase">
                      ACEST REGULAMENT STABILEȘTE NORMELE DE CONDUITĂ, PROCEDURILE OPERAȚIONALE ȘI RESPONSABILITĂȚILE MEMBRILOR D.I.I.C.O.T. REGULAMENTUL SE APLICĂ TUTUROR AGENȚILOR ȘI COLABORATORILOR D.I.I.C.O.T., INDIFERENT DE RANG SAU FUNCȚIE.
                      <br /><br />
                      <span className="text-red-500 font-black underline">
                        FIECARE GREȘEALĂ SAU NERESPECTAREA UNEI REGULI = FACTION WARN (FW), LA 3/3 FW VEȚI FI EXCLUȘI ȘI ADĂUGAȚI PE BLACKLIST! FIECARE FACTION WARN EXPIRĂ ÎN 10 ZILE.
                      </span>
                    </div>

                    <div className="space-y-4">
                      <h4 className="text-white font-black flex items-center gap-2 tracking-widest text-sm uppercase">
                        <span className="w-2 h-2 bg-red-600"></span> REGULAMENT INTERN PENTRU D.I.I.C.O.T.
                      </h4>
                      <ul className="space-y-3 text-sm list-none border-l border-white/10 pl-4 text-zinc-300">
                        <li>• Membrii D.I.I.C.O.T. sunt obligați să se conformeze ordinelor și indicațiilor coordonatorului de operațiuni!</li>
                        <li>• La întrebarea <span className="text-white font-bold">"Ați citit regulamentul D.I.I.C.O.T.?"</span> veți răspunde cu textul: <span className="text-red-500 font-black italic underline">„Sunt gata de intervenție!”</span></li>
                        <li>• Este <span className="text-red-600 font-black underline uppercase">STRICT INTERZISĂ</span> deconspirarea identității în timpul misiunilor sub acoperire ( RISTI OUT + BLACKLIST ).</li>
                        <li>• Uciderea suspectului este permisă doar în cazul în care acesta deschide focul asupra agenților sau civililor.</li>
                        <li>• Orice formă de corupție sau scurgere de informații către mafii se sancționează cu ( OUT + BLACKLIST ).</li>
                        <li>• Mandatul de percheziție se emite doar de către un rang de <span className="text-red-500 font-bold uppercase underline">Comisar</span>.</li>
                        <li>• <span className="text-red-600 font-black underline uppercase">IMPORTANT:</span> Când porți UNIFORMA ești în timpul serviciului.</li>
                      </ul>
                    </div>

                    <div className="text-[10px] opacity-50 uppercase tracking-widest text-center mt-10 italic">
                      © PHANTOM RO - UNITATEA SPECIALĂ D.I.I.C.O.T.
                    </div>
                  </div>
                )}

                {/* --- TAB MECANICI --- */}
                {tab === 'mecanici' && (
                  <div className="space-y-8 max-h-[850px] overflow-y-auto pr-4 custom-scrollbar">
                    
                    <div className="p-4 bg-red-600/10 border border-red-600/30 rounded-sm italic text-xs leading-relaxed uppercase">
                      ACEST REGULAMENT STABILEȘTE NORMELE DE CONDUITĂ, PROCEDURILE OPERAȚIONALE ȘI RESPONSABILITĂȚILE MECANICILOR DIN PHANTOM. 
                      <br /><br />
                      <span className="text-red-500 font-black underline">
                        FIECARE GREȘEALĂ SAU NERESPECTAREA UNEI REGULI ADUCE SANCȚIUNEA DE FACTION WARN (FW)! 
                        LA 3/3 FACTION WARN VEȚI FI EXCLUȘI DIN DEPARTAMENTUL DE MECANICI PHANTOM! 
                        FIECARE FACTION WARN (FW) EXPIRĂ ÎN 14 ZILE.
                      </span>
                    </div>

                    <div className="space-y-4">
                      <h4 className="text-white font-black flex items-center gap-2 tracking-widest text-sm uppercase">
                        <span className="w-2 h-2 bg-red-600"></span> GHID OPERAȚIONAL MECANICI PHANTOM
                      </h4>
                      <ul className="space-y-3 text-sm list-none border-l border-white/10 pl-4 text-zinc-300">
                        <li>• <span className="text-white font-bold underline">Respectul:</span> Respectul față de clienți și colegi este prioritar.</li>
                        <li>• Mecanicii sunt obligați să răspundă la apelurile de service în ordinea primirii lor.</li>
                        <li>• <span className="text-red-500 font-bold uppercase underline">STRICT INTERZIS:</span> Folosirea platformei sau a vehiculelor în SCOPURI PERSONALE.</li>
                        <li>• <span className="text-red-600 font-black underline uppercase">Corupție:</span> Orice formă de corupție se sancționează cu OUT + BLACKLIST.</li>
                        <li>• Utilizarea comenzii <code className="bg-white/10 px-2 py-0.5 rounded text-red-400">/me</code> este obligatorie.</li>
                        <li>• <span className="text-red-500 font-bold uppercase underline">Trafic:</span> STRICT INTERZIS să reparați mașini în mijlocul străzii.</li>
                      </ul>
                    </div>

                    <div className="text-[10px] opacity-50 uppercase tracking-widest text-center mt-10 italic">
                      © PHANTOM RO - DEPARTAMENTUL MECANICI
                    </div>
                  </div>
                )}

              </div>

              {/* FOOTER DOC */}
              <div className="mt-16 pt-8 border-t border-white/5 flex items-center justify-between">
                 <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full animate-ping"></div>
                    <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">Document Oficial Phantom RO</span>
                 </div>
                 <button className="text-xs font-black text-red-600 hover:text-white transition-colors uppercase tracking-widest group">
                    Descarcă PDF <i className="fas fa-download ml-2 group-hover:translate-y-1 transition-transform"></i>
                 </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #dc2626; border-radius: 10px; }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.4s ease-out forwards; }
      `}</style>
    </main>
  );
}
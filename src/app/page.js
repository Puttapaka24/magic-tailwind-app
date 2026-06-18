export default function Home() {
  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-pink-200 via-purple-200 to-cyan-200 bg-[length:400%_400%] animate-gradient-slow flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Decorative Dreamy Background Elements */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-pink-300/30 rounded-full blur-3xl animate-pulse pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-300/20 rounded-full blur-3xl animate-pulse pointer-events-none"></div>

      {/* Main Glassmorphic Card */}
      <div className="max-w-2xl w-full bg-white/60 backdrop-blur-xl rounded-[32px] shadow-[0_25px_50px_-12px_rgba(168,85,247,0.15)] border-2 border-white/70 overflow-hidden flex flex-col md:flex-row p-6 md:p-10 gap-6 md:gap-10 transition-all duration-500 hover:shadow-[0_30px_60px_-10px_rgba(236,72,153,0.25)] hover:scale-[1.01]">
        
        {/* Left Side: Avatar Container */}
        <div className="flex flex-col items-center justify-center min-w-[150px]">
          {/* Unicorn Avatar: Running standard native v4 bounce */}
          <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-purple-400 via-pink-400 to-cyan-300 flex items-center justify-center text-6xl shadow-xl border-4 border-white animate-bounce">
            🦄
          </div>
          {/* Level Badge */}
          <span className="mt-5 px-4 py-1.5 bg-gradient-to-r from-purple-600 via-purple-500 to-pink-500 text-white text-[11px] font-black uppercase tracking-widest rounded-full shadow-md animate-pulse">
            Level 99 Mage
          </span>
        </div>

        {/* Right Side: Profile Details */}
        <div className="flex-1 flex flex-col justify-center text-center md:text-left">
          
          {/* Title */}
          <h1 className="text-4xl font-black text-purple-950 tracking-tight drop-shadow-sm">
            Princess Developer ✨
          </h1>
          
          {/* Subtitle */}
          <p className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600 font-extrabold text-xs uppercase tracking-widest mt-2">
            Master of Next.js & Tailwind Sorcery
          </p>
          
          {/* Biography */}
          <p className="text-purple-900/80 text-sm mt-4 leading-relaxed font-medium">
            Currently rewriting the cosmos using semantic elements, automated utility compilers, and beautiful rolling fluid layouts.
          </p>

          {/* Stats Section: Hover-responsive panels */}
          <div className="grid grid-cols-3 gap-3 mt-6">
            
            <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-3 border border-purple-200/40 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/80">
              <span className="block text-2xl font-black text-purple-950">14</span>
              <span className="text-[10px] text-purple-500 font-bold uppercase tracking-wider">Quests</span>
            </div>
            
            <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-3 border border-purple-200/40 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/80">
              <span className="block text-2xl font-black text-indigo-600 animate-pulse">100%</span>
              <span className="text-[10px] text-indigo-500 font-bold uppercase tracking-wider">Mana</span>
            </div>
            
            <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-3 border border-purple-200/40 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/80">
              <span className="block text-2xl font-black text-pink-600">0</span>
              <span className="text-[10px] text-pink-500 font-bold uppercase tracking-wider">Bugs</span>
            </div>
            
          </div>

          {/* Action Button */}
          <button className="mt-6 w-full md:w-auto px-8 py-3.5 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 text-white font-black text-sm rounded-xl shadow-lg shadow-pink-500/20 hover:shadow-purple-500/30 transition-all duration-300 transform active:scale-95 hover:scale-[1.03]">
            Cast Tailwind Spell 🔮
          </button>
        </div>

      </div>
    </main>
  );
}
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4">
      {/* Bagian Tulisan Hero */}
      <h1 className="text-7xl font-black italic tracking-tighter text-white mb-4">
        STACK. <span className="text-cyan-400">CLEAR.</span> EARN.
      </h1>
      
      <p className="max-w-2xl text-gray-400 text-lg mb-10">
        Skill-based arcade on Solana — 4,000 deterministic puzzle levels. 
        Earn by playing better, not by gambling.
      </p>

      {/* Bagian Tombol Utama */}
      <div className="flex gap-4">
        <Link 
          to="/map" 
          className="px-8 py-4 bg-cyan-500 text-black font-bold rounded-xl hover:shadow-[0_0_20px_rgba(6,182,212,0.6)] transition-all uppercase tracking-widest"
        >
          Launch Game
        </Link>
        
        <button 
  onClick={() => {
    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: 'smooth'
    });
  }}
  className="px-8 py-3 bg-slate-800 text-white font-bold rounded-lg border border-white/10 hover:bg-slate-700 transition-all"
>
  LEARN MECHANICS
</button>
      </div>
    </div>
  );
};

export default Home;
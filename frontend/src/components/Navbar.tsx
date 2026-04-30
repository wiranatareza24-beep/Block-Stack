import { useState } from 'react'; // 1. WAJIB TAMBAH INI
import { Link } from 'react-router-dom';

const Navbar = () => {
  // 2. STATE HARUS DI DALAM SINI
  const [connected, setConnected] = useState(false);

  const handleConnect = () => {
    setConnected(true);
    alert("Wallet Connected: 0x...7a2b");
  };

  return (
    <nav className="flex justify-between items-center px-10 py-5 border-b border-white/10 bg-[#0B0E14]/80 backdrop-blur-md sticky top-0 z-50">
  {/* Bungkus logo dengan Link ke "/" */}
  <Link to="/" className="text-2xl font-black italic tracking-tighter text-cyan-400 cursor-pointer hover:opacity-80 transition-all">
    BLOCK.STACK
  </Link>

      <div className="flex gap-8 font-bold text-sm uppercase tracking-widest text-gray-400">
        <Link to="/" className="hover:text-cyan-400 transition">Home</Link>
        <Link to="/map" className="hover:text-cyan-400 transition">Map</Link>
        <Link to="/faq" className="hover:text-cyan-400 transition">FAQ</Link>
      </div>

      <button 
        onClick={handleConnect}
        className="px-6 py-2 bg-cyan-500 rounded-full font-bold text-black hover:shadow-[0_0_15px_rgba(6,182,212,0.5)] transition-all"
      >
        {connected ? "0x...7a2b" : "CONNECT WALLET"}
      </button>
    </nav>
  );
};

export default Navbar;
import { useState } from 'react';

const FAQ = () => {
  // Data pertanyaan & jawaban
  const faqs = [
    { 
      q: "Is this gambling?", 
      a: "No, this is a skill-based arcade game on Solana. Your success depends on your timing and precision, not luck." 
    },
    { 
      q: "How are prizes distributed?", 
      a: "Prizes are distributed automatically via smart contracts to your connected Solana wallet once you achieve certain milestones." 
    },
    { 
      q: "What if I disconnect during a game?", 
      a: "The game state is saved locally, but for on-chain rewards, a stable connection is required to verify the transaction." 
    },
    { 
      q: "Can I use the same ticket multiple times?", 
      a: "Each ticket is unique. Once used to start a competitive round, it will be consumed." 
    }
  ];

  // Logic buat buka tutup
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="flex flex-col items-center py-20 px-4 min-h-screen bg-[#0b0e14]">
      <h1 className="text-5xl font-black text-cyan-400 mb-12 italic tracking-tighter">FAQ</h1>
      
      <div className="w-full max-w-2xl space-y-4">
        {faqs.map((item, index) => (
          <div 
            key={index} 
            className="border border-white/5 bg-slate-900/40 rounded-2xl overflow-hidden transition-all"
          >
            <button 
              onClick={() => toggleFaq(index)}
              className="w-full p-6 flex justify-between items-center hover:bg-white/5 text-left"
            >
              <span className="text-white font-bold text-lg">{item.q}</span>
              <span className="text-cyan-400 text-2xl font-light">
                {openIndex === index ? '−' : '+'}
              </span>
            </button>
            
            {openIndex === index && (
              <div className="px-6 pb-6 text-gray-400 leading-relaxed animate-in fade-in slide-in-from-top-2 duration-300">
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
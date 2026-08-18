import React, { useState, useEffect, useRef } from 'react';
import { Terminal, X, Send } from 'lucide-react';
import confetti from 'canvas-confetti';

interface EasterEggModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EasterEggModal: React.FC<EasterEggModalProps> = ({ isOpen, onClose }) => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<Array<{ cmd?: string; text: string; isError?: boolean }>>([
    { text: '===================================================' },
    { text: '   ACDYON TECHNOLOGIES - SNOW RESILIENCE v3.0      ' },
    { text: '===================================================' },
    { text: 'EASTER EGG UNLOCKED! Type "help", "ciphers", or "secret".' },
  ]);
  
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      // Fire confetti when Easter Egg is unlocked!
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#4F46E5', '#10B981', '#FFFFFF', '#6366F1'],
      });
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    const newEntries: Array<{ cmd?: string; text: string; isError?: boolean }> = [
      { cmd: inputVal, text: `> ${inputVal}` },
    ];

    switch (cmd) {
      case 'help':
        newEntries.push({ text: 'Available Commands: status, ciphers, secret, acdyon, clear, exit' });
        break;
      case 'status':
        newEntries.push({ text: '[OK] Engine: Operational | Mode: 80% Snow White | Jitter: Active' });
        break;
      case 'ciphers':
        newEntries.push({ text: '[TLS] Cipher Suites Loaded: GREASE, TLS_AES_128_GCM_SHA256, ECDHE-ECDSA' });
        break;
      case 'secret':
        newEntries.push({ text: '🎉 BONUS ROUND COMPLETED! "Build It Like You Mean It" — Acdyon Engineering 2026' });
        confetti({ particleCount: 150, spread: 110 });
        break;
      case 'acdyon':
        newEntries.push({ text: 'Acdyon Engineering: "We grade judgment, not tool choice."' });
        break;
      case 'clear':
        setHistory([]);
        setInputVal('');
        return;
      case 'exit':
        onClose();
        return;
      default:
        newEntries.push({ text: `Command not recognized: "${cmd}". Type "help" for options.`, isError: true });
    }

    setHistory((prev) => [...prev, ...newEntries]);
    setInputVal('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="w-full max-w-2xl rounded-3xl bg-slate-950 border border-indigo-500/40 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        
        {/* Terminal Header */}
        <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Terminal className="w-4 h-4 text-indigo-400" />
            <span className="text-xs font-mono font-bold text-slate-100">
              Acdyon Terminal (Easter Egg Unlocked)
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Terminal History */}
        <div className="p-4 flex-1 overflow-y-auto font-mono text-xs text-slate-100 space-y-1.5 leading-relaxed bg-slate-950">
          {history.map((item, index) => (
            <div key={index} className={item.isError ? 'text-rose-400' : 'text-indigo-200'}>
              {item.text}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Terminal Input */}
        <form onSubmit={handleCommandSubmit} className="p-3 bg-slate-900 border-t border-slate-800 flex items-center gap-2">
          <span className="text-indigo-400 font-mono font-bold text-xs pl-2">$</span>
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Type 'secret' or 'help'..."
            className="flex-1 bg-transparent text-xs font-mono text-white focus:outline-none placeholder-slate-500"
            autoFocus
          />
          <button
            type="submit"
            className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono font-bold transition-colors flex items-center gap-1"
          >
            <Send className="w-3 h-3" /> Run
          </button>
        </form>

      </div>
    </div>
  );
};

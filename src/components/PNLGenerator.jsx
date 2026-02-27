import React, { useState, useRef } from 'react';
import { Download, TrendingUp, TrendingDown, RefreshCcw } from 'lucide-react';
import { cn } from '../lib/utils';

const PNLGenerator = () => {
  const [formData, setFormData] = useState({
    symbol: 'PONZILIO/USD',
    direction: 'LONG',
    leverage: 10,
    entryPrice: 0.0042,
    markPrice: 0.0069,
    referral: 'PONZILIO',
  });
  
  const cardRef = useRef(null);

  const calculatePNL = () => {
    const { entryPrice, markPrice, leverage, direction } = formData;
    if (!entryPrice || !markPrice) return 0;
    
    let pnlPercent = 0;
    if (direction === 'LONG') {
      pnlPercent = ((markPrice - entryPrice) / entryPrice) * leverage * 100;
    } else {
      pnlPercent = ((entryPrice - markPrice) / entryPrice) * leverage * 100;
    }
    return pnlPercent.toFixed(2);
  };

  const pnl = calculatePNL();
  const isPositive = pnl >= 0;

  const handleDownload = async () => {
    if (cardRef.current) {
        // We use import html2canvas from 'html2canvas' in the top, but here I used toPng which is wrong import for html2canvas usually. 
        // Let's stick to standard html2canvas usage.
        const html2canvas = (await import('html2canvas')).default;
        const canvas = await html2canvas(cardRef.current, {
            backgroundColor: '#111111',
            scale: 2, // higher resolution
        });
        const link = document.createElement('a');
        link.download = `ponzilio-pnl-${Date.now()}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'entryPrice' || name === 'markPrice' || name === 'leverage' ? parseFloat(value) : value
    }));
  };

  return (
    <div className="flex flex-col gap-8 w-full max-w-4xl mx-auto p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Controls */}
        <div className="bg-trench-card border border-trench-border p-6 rounded-lg space-y-4 shadow-lg shadow-trench-green/5">
          <h2 className="text-xl font-mono text-trench-green mb-4 flex items-center gap-2">
            <RefreshCcw size={20} /> CONFIGURATION
          </h2>
          
          <div className="space-y-2">
            <label className="text-gray-400 text-sm font-mono">Pair Symbol</label>
            <input 
              type="text" 
              name="symbol"
              value={formData.symbol} 
              onChange={handleChange}
              className="w-full bg-black border border-trench-border text-white p-2 rounded focus:border-trench-green focus:outline-none font-mono"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-gray-400 text-sm font-mono">Direction</label>
              <select 
                name="direction"
                value={formData.direction} 
                onChange={handleChange}
                className="w-full bg-black border border-trench-border text-white p-2 rounded focus:border-trench-green focus:outline-none font-mono"
              >
                <option value="LONG">LONG</option>
                <option value="SHORT">SHORT</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-gray-400 text-sm font-mono">Leverage (x)</label>
              <input 
                type="number" 
                name="leverage"
                value={formData.leverage} 
                onChange={handleChange}
                className="w-full bg-black border border-trench-border text-white p-2 rounded focus:border-trench-green focus:outline-none font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-gray-400 text-sm font-mono">Entry Price</label>
              <input 
                type="number" 
                name="entryPrice"
                step="0.0001"
                value={formData.entryPrice} 
                onChange={handleChange}
                className="w-full bg-black border border-trench-border text-white p-2 rounded focus:border-trench-green focus:outline-none font-mono"
              />
            </div>
            <div className="space-y-2">
              <label className="text-gray-400 text-sm font-mono">Mark Price</label>
              <input 
                type="number" 
                name="markPrice"
                step="0.0001"
                value={formData.markPrice} 
                onChange={handleChange}
                className="w-full bg-black border border-trench-border text-white p-2 rounded focus:border-trench-green focus:outline-none font-mono"
              />
            </div>
          </div>
            
            <div className="space-y-2">
                <label className="text-gray-400 text-sm font-mono">Referral Code</label>
                <input
                    type="text"
                    name="referral"
                    value={formData.referral}
                    onChange={handleChange}
                    className="w-full bg-black border border-trench-border text-white p-2 rounded focus:border-trench-green focus:outline-none font-mono"
                />
            </div>

          <button 
            onClick={handleDownload}
            className="w-full bg-trench-green text-black font-bold py-3 px-4 rounded hover:bg-green-400 transition-colors flex items-center justify-center gap-2 mt-4 font-mono"
          >
            <Download size={20} /> DOWNLOAD CARD
          </button>
        </div>

        {/* Preview */}
        <div className="flex items-center justify-center bg-black border border-trench-border rounded-lg p-4 overflow-hidden relative">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-trench-green/10 via-black to-black opacity-50 pointer-events-none"></div>
          <div 
            ref={cardRef}
            className="relative bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] p-8 rounded-xl border border-[#333333] w-full aspect-[4/5] flex flex-col justify-between shadow-2xl"
            style={{
                backgroundImage: `radial-gradient(circle at 50% 50%, rgba(0, 255, 65, 0.03) 0%, transparent 50%), repeating-linear-gradient(0deg, transparent, transparent 1px, #111 1px, #111 2px)`
            }}
          >
            {/* Header */}
            <div className="flex justify-between items-start">
              <div className="flex flex-col">
                <h1 className="text-3xl font-black text-[#ffffff] tracking-tighter italic">{formData.symbol}</h1>
                <div className={cn(
                  "text-sm font-bold px-2 py-0.5 rounded w-fit mt-1",
                  formData.direction === 'LONG' ? "bg-[#00ff4133] text-[#00ff41]" : "bg-[#ff003333] text-[#ff0033]"
                )}>
                  {formData.direction} {formData.leverage}X
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-[#6b7280] font-mono">derp.trade</div>
                <div className="text-[#ffffff] font-bold tracking-widest">PONZILIO</div>
              </div>
            </div>

            {/* PNL Big Display */}
            <div className="flex flex-col items-center justify-center my-8">
              <div className={cn(
                "text-6xl font-black tracking-tighter drop-shadow-lg",
                isPositive ? "text-[#00ff41]" : "text-[#ff0033]"
              )}>
                {isPositive ? '+' : ''}{pnl}%
              </div>
              <div className="text-[#9ca3af] font-mono text-sm mt-2">ROE</div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 border-t border-dashed border-[#1f2937] pt-6">
              <div>
                <div className="text-[#6b7280] text-xs font-mono uppercase">Entry Price</div>
                <div className="text-[#ffffff] font-mono">{formData.entryPrice}</div>
              </div>
              <div className="text-right">
                <div className="text-[#6b7280] text-xs font-mono uppercase">Mark Price</div>
                <div className="text-[#ffffff] font-mono">{formData.markPrice}</div>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-auto pt-6 flex justify-between items-end">
              <div>
                <div className="text-[#4b5563] text-xs font-mono">Referral Code</div>
                <div className="text-[#00ff41] font-bold font-mono">{formData.referral}</div>
              </div>
              
              {/* QR Code Placeholder / Branding */}
              <div className="flex flex-col items-end gap-1">
                  <div className="w-16 h-16 bg-[#ffffff] p-1 rounded-sm">
                      {/* Simple CSS QR Code Pattern Simulation */}
                      <div className="w-full h-full bg-black grid grid-cols-4 gap-0.5 p-0.5">
                          {[...Array(16)].map((_, i) => (
                              <div key={i} className={cn("bg-[#ffffff]", Math.random() > 0.5 ? "opacity-100" : "opacity-0")} />
                          ))}
                      </div>
                  </div>
              </div>
            </div>
            
            {/* Watermark */}
             <div className="absolute bottom-2 right-1/2 translate-x-1/2 text-[10px] text-[#374151] font-mono opacity-50">
                generated by ponzilio tools
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PNLGenerator;

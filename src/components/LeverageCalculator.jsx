import React, { useState } from 'react';
import { Calculator, AlertTriangle, Info } from 'lucide-react';

const LeverageCalculator = () => {
  const [inputs, setInputs] = useState({
    collateral: 100,
    leverage: 10,
    entryPrice: 0.0042,
  });

  const calculateLiquidation = () => {
    // Simplified liquidation logic for estimation
    // Long: Entry * (1 - 1/Leverage + MaintenanceMargin) - simplified to just 1/Lev for rough estimate
    // Liquidation Price = Entry Price * (1 - (1 / Leverage))
    
    // Using a standard maintenance margin assumption (e.g., 1%)
    // But for "trench" tools, simple is better.
    // Long Liq = Entry * (1 - 1/Lev)
    
    const { entryPrice, leverage } = inputs;
    if (!entryPrice || !leverage) return 0;
    
    // For Long
    const liqPrice = entryPrice * (1 - (1 / leverage));
    return liqPrice > 0 ? liqPrice.toFixed(6) : 0;
  };

  const liquidationPrice = calculateLiquidation();
  const positionSize = inputs.collateral * inputs.leverage;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputs(prev => ({
      ...prev,
      [name]: parseFloat(value)
    }));
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 mt-8">
      <div className="bg-trench-card border border-trench-border rounded-lg p-6 shadow-lg">
        <h2 className="text-xl font-mono text-trench-green mb-6 flex items-center gap-2">
          <Calculator size={20} /> LEVERAGE CALCULATOR (TRENCH EDITION)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-gray-400 text-sm font-mono">Collateral ($)</label>
              <input 
                type="number" 
                name="collateral"
                value={inputs.collateral} 
                onChange={handleChange}
                className="w-full bg-black border border-trench-border text-white p-2 rounded focus:border-trench-green focus:outline-none font-mono"
              />
            </div>
            <div className="space-y-2">
              <label className="text-gray-400 text-sm font-mono">Leverage (x)</label>
              <input 
                type="number" 
                name="leverage"
                value={inputs.leverage} 
                onChange={handleChange}
                className="w-full bg-black border border-trench-border text-white p-2 rounded focus:border-trench-green focus:outline-none font-mono"
              />
            </div>
            <div className="space-y-2">
              <label className="text-gray-400 text-sm font-mono">Entry Price</label>
              <input 
                type="number" 
                name="entryPrice"
                step="0.0001"
                value={inputs.entryPrice} 
                onChange={handleChange}
                className="w-full bg-black border border-trench-border text-white p-2 rounded focus:border-trench-green focus:outline-none font-mono"
              />
            </div>
          </div>

          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-black border border-trench-border p-4 rounded flex flex-col justify-center items-center text-center">
              <div className="text-gray-500 text-xs font-mono mb-2">TOTAL POSITION SIZE</div>
              <div className="text-3xl font-bold text-white font-mono">${positionSize.toLocaleString()}</div>
              <div className="text-xs text-trench-green mt-2">
                 {inputs.leverage > 20 ? "DANGEROUSLY BASED" : "SAFE & SOUND"}
              </div>
            </div>

            <div className="bg-black border border-trench-border p-4 rounded flex flex-col justify-center items-center text-center relative overflow-hidden">
               {inputs.leverage >= 50 && (
                   <div className="absolute inset-0 bg-trench-red/10 animate-pulse pointer-events-none"></div>
               )}
              <div className="text-gray-500 text-xs font-mono mb-2 flex items-center gap-1">
                 LIQUIDATION PRICE <AlertTriangle size={12} className="text-trench-red" />
              </div>
              <div className="text-3xl font-bold text-trench-red font-mono">{liquidationPrice}</div>
              <div className="text-xs text-gray-500 mt-2">
                 If price hits this, you go back to McDonald's
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-6 p-4 bg-trench-green/5 border border-trench-green/20 rounded text-xs font-mono text-gray-400 flex gap-2">
            <Info size={16} className="text-trench-green flex-shrink-0" />
            <p>
                Calculations are estimates. Derp.trade uses an AMM model which might have slippage and specific liquidation parameters. Always DYOR.
            </p>
        </div>
      </div>
    </div>
  );
};

export default LeverageCalculator;

import React, { useState } from 'react';
import PNLGenerator from './components/PNLGenerator';
import LeverageCalculator from './components/LeverageCalculator';
import LandingPage from './components/LandingPage';
import { Terminal, LineChart, Home } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('landing');

  const renderContent = () => {
    switch(activeTab) {
      case 'landing': return <LandingPage onStart={() => setActiveTab('generator')} />;
      case 'generator': return <PNLGenerator />;
      case 'calculator': return <LeverageCalculator />;
      default: return <LandingPage />;
    }
  };

  return (
    <div className="min-h-screen bg-trench-dark text-white font-mono selection:bg-trench-green selection:text-black">
      {/* Navbar */}
      <nav className="border-b border-trench-border bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => setActiveTab('landing')}
          >
            <div className="bg-trench-green text-black p-1 rounded font-bold">
              <Terminal size={20} />
            </div>
            <span className="font-bold text-xl tracking-tighter">
              PONZILIO <span className="text-trench-green">TOOLS</span>
            </span>
          </div>
          <div className="text-xs text-gray-500 hidden sm:block">
            BUILT FOR THE TRENCHES
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="py-8 px-4">
        {activeTab !== 'landing' && (
          <div className="max-w-4xl mx-auto mb-8 animate-in fade-in slide-in-from-top-4 duration-500">
             <div className="flex justify-center gap-4">
                <button
                  onClick={() => setActiveTab('generator')}
                  className={`px-6 py-2 rounded-full border transition-all ${
                    activeTab === 'generator' 
                      ? 'bg-trench-green text-black border-trench-green font-bold shadow-[0_0_15px_rgba(0,255,65,0.3)]' 
                      : 'bg-black text-gray-400 border-trench-border hover:border-gray-500'
                  }`}
                >
                  PNL CARD GENERATOR
                </button>
                <button
                  onClick={() => setActiveTab('calculator')}
                  className={`px-6 py-2 rounded-full border transition-all ${
                    activeTab === 'calculator' 
                      ? 'bg-trench-green text-black border-trench-green font-bold shadow-[0_0_15px_rgba(0,255,65,0.3)]' 
                      : 'bg-black text-gray-400 border-trench-border hover:border-gray-500'
                  }`}
                >
                  LEVERAGE CALCULATOR
                </button>
             </div>
          </div>
        )}

        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="border-t border-trench-border mt-12 py-8 bg-black">
        <div className="max-w-6xl mx-auto px-4 text-center text-gray-600 text-sm">
          <p>This is a community tool. Not financial advice.</p>
          <p className="mt-2">
            Powering <a href="https://derp.trade" target="_blank" className="text-trench-green hover:underline">derp.trade</a> x <a href="#" className="text-trench-green hover:underline">Ponzilio</a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;

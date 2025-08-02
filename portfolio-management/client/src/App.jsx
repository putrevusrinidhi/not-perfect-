import React, { useEffect, useState } from 'react';
import AddItemForm from './components/AddItemForm';
import PortfolioTable from './components/PortfolioTable';
import PortfolioChart from './components/PortfolioChart';
import FuturisticDashboard from './components/FuturisticDashboard';
import { portfolioAPI } from './api';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './index.css';

// Matrix Rain Component
const MatrixRain = () => {
  useEffect(() => {
    const canvas = document.getElementById('matrix');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const matrix = '0123456789ABCDEF$¥£€₿⟡⟠⟣⟢∞∆∇∅∈∋∩∪⊂⊃⊆⊇∀∃∄∈∋∌∍∥∦∧∨⊕⊗⊙⊖⊘⊚⊛⊜⊝⊞⊟⊠⊡⊢⊣⊤⊥⊦⊧⊨⊩⊪⊫⊬⊭⊮⊯⊰⊱⊲⊳⊴⊵⊶⊷⊸⊹⊺⊻⊼⊽⊾⊿⋀⋁⋂⋃⋄⋅⋆⋇⋈⋉⋊⋋⋌⋍⋎⋏⋐⋑⋒⋓⋔⋕⋖⋗⋘⋙⋚⋛⋜⋝⋞⋟⋠⋡⋢⋣⋤⋥⋦⋧⋨⋩⋪⋫⋬⋭⋮⋯⋰⋱⋲⋳⋴⋵⋶⋷⋸⋹⋺⋻⋼⋽⋾⋿';
    
    const drops = [];
    const columns = canvas.width / 15;
    
    for (let x = 0; x < columns; x++) {
      drops[x] = 1;
    }
    
    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.fillStyle = '#00ff41';
      ctx.font = '12px Orbitron';
      
      for (let i = 0; i < drops.length; i++) {
        const text = matrix[Math.floor(Math.random() * matrix.length)];
        ctx.fillText(text, i * 15, drops[i] * 15);
        
        if (drops[i] * 15 > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };
    
    const interval = setInterval(draw, 50);
    return () => clearInterval(interval);
  }, []);
  
  return (
    <canvas 
      id="matrix" 
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 opacity-30"
      style={{ background: 'transparent' }}
    />
  );
};

// Particle System Component
const ParticleSystem = () => {
  const [particles, setParticles] = useState([]);
  
  useEffect(() => {
    const newParticles = [];
    for (let i = 0; i < 50; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
        color: ['#00f5ff', '#ff00ff', '#00ff00', '#ff6600'][Math.floor(Math.random() * 4)]
      });
    }
    setParticles(newParticles);
  }, []);
  
  return (
    <div className="fixed inset-0 pointer-events-none z-10">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="absolute rounded-full opacity-60"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: particle.color,
            boxShadow: `0 0 ${particle.size * 3}px ${particle.color}`,
            animation: `float ${6 + Math.random() * 4}s ease-in-out infinite`
          }}
        />
      ))}
    </div>
  );
};

// Holographic HUD Component
const HolographicHUD = ({ currentTime, marketStatus }) => {
  return (
    <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-20">
      {/* Top HUD Bar */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
        <div className="holographic text-white px-4 py-2 rounded-lg font-orbitron text-sm border border-cyan-400 bg-black bg-opacity-30">
          QUANTUM PORTFOLIO v3.0
        </div>
        <div className="flex space-x-4">
          <div className="neon-border px-3 py-1 rounded text-cyan-400 text-sm font-orbitron bg-black bg-opacity-50">
            {currentTime.toLocaleTimeString()}
          </div>
          <div className={`px-3 py-1 rounded text-sm font-orbitron flex items-center space-x-2 ${
            marketStatus === 'LIVE' ? 'text-green-400' : 'text-red-400'
          } bg-black bg-opacity-50 neon-border`}>
            <div className={`w-2 h-2 rounded-full animate-pulse ${
              marketStatus === 'LIVE' ? 'bg-green-400' : 'bg-red-400'
            }`} />
            <span>{marketStatus}</span>
          </div>
        </div>
      </div>
      
      {/* Corner Elements */}
      <div className="absolute top-4 left-4 w-16 h-16 border-t-2 border-l-2 border-cyan-400 opacity-60" />
      <div className="absolute top-4 right-4 w-16 h-16 border-t-2 border-r-2 border-cyan-400 opacity-60" />
      <div className="absolute bottom-4 left-4 w-16 h-16 border-b-2 border-l-2 border-cyan-400 opacity-60" />
      <div className="absolute bottom-4 right-4 w-16 h-16 border-b-2 border-r-2 border-cyan-400 opacity-60" />
      
      {/* Scanning Lines */}
      <div className="absolute top-20 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-pulse" />
      <div className="absolute bottom-20 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-pulse" />
    </div>
  );
};

const App = () => {
  const [portfolioItems, setPortfolioItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [viewMode, setViewMode] = useState('futuristic'); // 'classic' or 'futuristic'

  const fetchPortfolioItems = async () => {
    setLoading(true);
    setError('');
    try {
      const items = await portfolioAPI.getAllItems();
      setPortfolioItems(items);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch portfolio items');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPortfolioItems();
  }, []);

  if (viewMode === 'futuristic') {
    return (
      <>
        <FuturisticDashboard portfolioItems={portfolioItems} />
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* View Toggle */}
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={() => setViewMode(viewMode === 'futuristic' ? 'classic' : 'futuristic')}
          className="bg-red-600 text-white px-4 py-2 rounded-full hover:bg-red-700 transition-all duration-300 flex items-center space-x-2 shadow-md"
        >
          <span>{viewMode === 'futuristic' ? '📊' : '🚀'}</span>
          <span>{viewMode === 'futuristic' ? 'Classic View' : 'HSBC Dashboard'}</span>
        </button>
      </div>
      
      {/* Subtle Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-red-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-gray-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-red-200 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"></div>
      </div>
      <div className="max-w-7xl mx-auto py-10 px-4 relative z-10">
        <div className="text-center mb-10 transform hover:scale-105 transition-transform duration-300">
          <div className="flex justify-center mb-4">
            <img src="/hsbc-logo.svg" alt="HSBC Logo" className="h-20 w-20" />
          </div>
          <h1 className="text-5xl font-bold text-red-600 mb-4">
            Portfolio Management
          </h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto py-2 px-6">
            Advanced Investment Tracking with AI-Powered Insights
          </p>
        </div>
      <AddItemForm onItemAdded={fetchPortfolioItems} />
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg shadow-sm mb-4">
          {error}
        </div>
      )}
      {loading ? (
        <div className="text-center py-10">
          <p className="text-xl text-gray-500">Loading...</p>
        </div>
      ) : (
        <>
          <PortfolioTable items={portfolioItems} onItemDeleted={fetchPortfolioItems} />
          <PortfolioChart items={portfolioItems} />
        </>
      )}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      </div>
    </div>
  );
};

export default App;


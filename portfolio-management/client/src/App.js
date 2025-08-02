import React, { useEffect, useState } from 'react';
import AddItemForm from './components/AddItemForm';
import PortfolioTable from './components/PortfolioTable';
import PortfolioChart from './components/PortfolioChart';
import EnhancedElements from './components/EnhancedElements';
import { portfolioAPI } from './api';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './index.css';

const App = () => {
  const [portfolioItems, setPortfolioItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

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

  return (
    <div className="min-h-screen bg-gray-50 font-banking">
      <ToastContainer position="top-right" autoClose={5000} hideProgressBar={false} newestOnTop closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover />
      {/* HSBC Header */}
      <header className="hsbc-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center" style={{backgroundColor: '#db0011'}}>
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <div>
                <h1 className="banking-heading hsbc-text-primary mb-1">
                  Portfolio Management
                </h1>
                <p className="banking-caption text-gray-600">
                  Professional Investment Tracking & Analytics
                </p>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <div className="text-right">
                <p className="banking-caption text-gray-500">Last Updated</p>
                <p className="banking-body font-medium">{new Date().toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error Display */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-red-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <p className="text-red-700 font-medium">{error}</p>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="text-center py-16">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-gray-600">Loading your portfolio...</p>
          </div>
        ) : (
          /* 2-Column Layout */
          <div className="space-y-8">
            {/* Enhanced Elements Showcase */}
            <EnhancedElements />
            
            {/* Portfolio Management */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Panel - Add Item Form */}
              <div className="lg:col-span-4">
                <AddItemForm onItemAdded={fetchPortfolioItems} />
              </div>

              {/* Right Panel - Portfolio Overview */}
              <div className="lg:col-span-8 space-y-6">
                <PortfolioTable items={portfolioItems} onItemDeleted={fetchPortfolioItems} onItemUpdated={fetchPortfolioItems} />
                <PortfolioChart items={portfolioItems} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;

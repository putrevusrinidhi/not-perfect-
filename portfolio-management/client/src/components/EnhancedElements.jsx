import React, { useState, useEffect } from 'react';
import { portfolioAPI } from '../api';
import { toast } from 'react-toastify';
import './EnhancedElements.css';

const EnhancedElements = () => {
  // UI state
  const [selectValue, setSelectValue] = useState('option1');
  const [isChecked, setIsChecked] = useState(false);
  
  // Portfolio data
  const [portfolioItems, setPortfolioItems] = useState([]);
  const [portfolioLoading, setPortfolioLoading] = useState(false);

  // Fetch portfolio items on component mount
  useEffect(() => {
    fetchPortfolioItems();
  }, []);

  const fetchPortfolioItems = async () => {
    setPortfolioLoading(true);
    try {
      const items = await portfolioAPI.getAllItems();
      setPortfolioItems(items);
    } catch (err) {
      toast.error('Failed to fetch portfolio items');
    } finally {
      setPortfolioLoading(false);
    }
  };

  // Asset types for display purposes only
  const assetTypes = ['stock', 'bond', 'crypto', 'mutual_fund', 'etf', 'real_estate', 'commodity'];

  return (
    <div className="enhanced-container">
      <h2 className="enhanced-h2 mb-6">Enhanced Portfolio Management</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Portfolio Summary */}
        <div className="enhanced-div">
          <h3 className="text-lg font-semibold mb-2">Portfolio Summary</h3>
          {portfolioLoading ? (
            <p>Loading portfolio data...</p>
          ) : portfolioItems.length === 0 ? (
            <p className="text-gray-600">No portfolio items found. Add your first investment using the form.</p>
          ) : (
            <div>
              <p className="text-gray-600 mb-2">Total Items: {portfolioItems.length}</p>
              <ul className="list-disc pl-5 space-y-1">
                {portfolioItems.slice(0, 5).map(item => (
                  <li key={item._id} className="text-gray-600">
                    {item.name} - {item.quantity} units at ${item.purchasePrice.toFixed(2)}
                  </li>
                ))}
                {portfolioItems.length > 5 && (
                  <li className="text-gray-500 italic">...and {portfolioItems.length - 5} more items</li>
                )}
              </ul>
            </div>
          )}
        </div>

        {/* Quick Stats */}
        <div className="enhanced-card">
          <h3 className="text-lg font-semibold mb-2">Quick Stats</h3>
          {portfolioLoading ? (
            <p>Loading stats...</p>
          ) : portfolioItems.length === 0 ? (
            <p className="text-gray-600">Add investments to see your portfolio stats.</p>
          ) : (
            <div className="space-y-2">
              <p className="text-gray-600">
                <span className="font-medium">Total Assets:</span> {portfolioItems.length}
              </p>
              <p className="text-gray-600">
                <span className="font-medium">Total Investment:</span> $
                {portfolioItems.reduce((sum, item) => sum + (item.quantity * item.purchasePrice), 0).toFixed(2)}
              </p>
              <p className="text-gray-600">
                <span className="font-medium">Asset Types:</span> {new Set(portfolioItems.map(item => item.type)).size}
              </p>
            </div>
          )}
        </div>
      </div>
      
      {/* UI Elements Showcase */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div>
          <h3 className="enhanced-h2 text-lg mb-4">Form Elements</h3>
          
          {/* Enhanced Input Example */}
          <div className="mb-4">
            <label htmlFor="enhanced-input" className="enhanced-label">Enhanced Input</label>
            <input
              id="enhanced-input"
              type="text"
              className="enhanced-input"
              placeholder="Type something here..."
              value={selectValue}
              onChange={(e) => setSelectValue(e.target.value)}
            />
          </div>

          {/* Enhanced Select Example */}
          <div className="mb-4">
            <label htmlFor="enhanced-select" className="enhanced-label">Enhanced Select</label>
            <select
              id="enhanced-select"
              className="enhanced-select"
              value={selectValue}
              onChange={(e) => setSelectValue(e.target.value)}
            >
              <option value="option1">Option 1</option>
              <option value="option2">Option 2</option>
              <option value="option3">Option 3</option>
            </select>
          </div>

          {/* Enhanced Checkbox Example */}
          <div className="mb-4">
            <label className="enhanced-checkbox-container">
              <input
                type="checkbox"
                className="enhanced-checkbox"
                checked={isChecked}
                onChange={() => setIsChecked(!isChecked)}
              />
              <span className="enhanced-checkbox-checkmark"></span>
              <span className="enhanced-checkbox-label">Enhanced Checkbox</span>
            </label>
          </div>
        </div>

        {/* Buttons Column */}
        <div>
          <h3 className="enhanced-h2 text-lg mb-4">Button Styles</h3>
          
          <div className="space-y-4">
            {/* Enhanced Button Example */}
            <div>
              <button className="enhanced-button w-full">
                Enhanced Button
              </button>
            </div>
            
            {/* Additional Button Variations */}
            <div className="grid grid-cols-2 gap-4">
              <button className="enhanced-button" style={{ background: 'linear-gradient(45deg, #3b82f6, #8b5cf6)' }}>
                Primary
              </button>
              <button className="enhanced-button" style={{ background: 'linear-gradient(45deg, #10b981, #059669)' }}>
                Success
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <button className="enhanced-button" style={{ background: 'linear-gradient(45deg, #f59e0b, #d97706)' }}>
                Warning
              </button>
              <button className="enhanced-button" style={{ background: 'linear-gradient(45deg, #ef4444, #dc2626)' }}>
                Danger
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Heading Examples */}
      <div className="mb-8">
        <h3 className="enhanced-h2 text-lg mb-4">Heading Styles</h3>
        
        <div className="enhanced-div">
          <h2 className="enhanced-h2 mb-4">Primary Heading</h2>
          <h3 className="enhanced-h2 text-lg mb-4">Secondary Heading</h3>
          <h4 className="enhanced-h2 text-base mb-4">Tertiary Heading</h4>
        </div>
      </div>

      {/* Usage Instructions */}
      <div className="enhanced-div mt-8">
        <h3 className="text-lg font-semibold mb-2">How to Use These Elements</h3>
        <p className="text-gray-600 mb-4">
          To use these enhanced elements in your application, simply add the corresponding CSS classes to your HTML elements:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-gray-600">
          <li><code className="bg-gray-100 px-2 py-1 rounded">enhanced-div</code> - For beautifully styled container divs</li>
          <li><code className="bg-gray-100 px-2 py-1 rounded">enhanced-input</code> - For styled form inputs</li>
          <li><code className="bg-gray-100 px-2 py-1 rounded">enhanced-h2</code> - For headings with gradient underlines</li>
          <li><code className="bg-gray-100 px-2 py-1 rounded">enhanced-button</code> - For gradient buttons with hover effects</li>
          <li><code className="bg-gray-100 px-2 py-1 rounded">enhanced-card</code> - For cards with 3D hover effects</li>
        </ul>
      </div>
    </div>
  );
};

export default EnhancedElements;
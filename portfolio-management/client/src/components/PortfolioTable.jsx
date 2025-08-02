import React, { useState } from 'react';
import { portfolioAPI } from '../api';
import { toast } from 'react-toastify';

const PortfolioTable = ({ items = [], onItemDeleted }) => {
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const [loading, setLoading] = useState(false);

  const handleEdit = (item) => {
    setEditingId(item._id);
    setEditData({
      name: item.name,
      quantity: item.quantity,
      purchasePrice: item.purchasePrice
    });
  };

  const handleSave = async (id) => {
    setLoading(true);
    try {
      await portfolioAPI.updateItem(id, editData);
      toast.success('Item updated successfully!');
      setEditingId(null);
      setEditData({});
      if (onItemDeleted) onItemDeleted();
    } catch (error) {
      toast.error('Failed to update item');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      setLoading(true);
      try {
        await portfolioAPI.deleteItem(id);
        toast.success('Item deleted successfully!');
        if (onItemDeleted) onItemDeleted();
      } catch (error) {
        toast.error('Failed to delete item');
      } finally {
        setLoading(false);
      }
    }
  };
  // Calculate total portfolio value
  const totalPortfolioValue = items.reduce((sum, item) => {
    return sum + (item.quantity * item.purchasePrice);
  }, 0);

  // Calculate unique asset types
  const uniqueAssetTypes = new Set(items.map(item => item.type)).size;

  // Summary cards data
  const summaryCards = [
    {
      title: 'Total Items',
      value: items.length,
      icon: (
        <svg className="w-5 h-5 text-slate-600" fill="currentColor" viewBox="0 0 20 20">
          <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />
        </svg>
      )
    },
    {
      title: 'Total Value',
      value: `$${totalPortfolioValue.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`,
      icon: (
        <svg className="w-5 h-5 text-slate-600" fill="currentColor" viewBox="0 0 20 20">
          <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
        </svg>
      )
    },
    {
      title: 'Asset Types',
      value: uniqueAssetTypes,
      icon: (
        <svg className="w-5 h-5 text-slate-600" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M17.707 9.293a1 1 0 010 1.414l-7 7a1 1 0 01-1.414 0l-7-7A.997.997 0 012 10V5a3 3 0 013-3h5c.256 0 .512.098.707.293l7 7zM5 6a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
        </svg>
      )
    }
  ];

  // If no items, show empty state
  if (!items || items.length === 0) {
    return (
      <div className="space-y-6">
        {/* Portfolio Overview Cards - Empty State */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Portfolio Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Items</p>
                  <p className="text-2xl font-semibold text-gray-900 mt-1">0</p>
                </div>
                <div className="flex-shrink-0">
                  <svg className="w-5 h-5 text-slate-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Value</p>
                  <p className="text-2xl font-semibold text-gray-900 mt-1">$0.00</p>
                </div>
                <div className="flex-shrink-0">
                  <svg className="w-5 h-5 text-slate-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Asset Types</p>
                  <p className="text-2xl font-semibold text-gray-900 mt-1">0</p>
                </div>
                <div className="flex-shrink-0">
                  <svg className="w-5 h-5 text-slate-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M17.707 9.293a1 1 0 010 1.414l-7 7a1 1 0 01-1.414 0l-7-7A.997.997 0 012 10V5a3 3 0 013-3h5c.256 0 .512.098.707.293l7 7zM5 6a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Empty State Message */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No portfolio items yet</h3>
          <p className="text-gray-500">Add your first investment using the form on the left to get started.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Portfolio Overview Cards - Enhanced HSBC Style */}
      <div className="hsbc-card p-6 shadow-lg hover:shadow-xl transition-all duration-300">
        <h2 className="banking-heading hsbc-text-primary text-xl font-semibold">Portfolio Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
          {summaryCards.map((card, index) => (
            <div key={index} className="hsbc-card p-5 hover:shadow-lg transition-all duration-300 transform hover:scale-105 border-l-4 border-red-600">
              <div className="flex items-center justify-between">
                <div>
                  <p className="banking-caption text-gray-600 mb-2 font-medium">{card.title}</p>
                  <p className="currency-large hsbc-text-primary text-2xl font-bold">{card.value}</p>
                </div>
                <div className="icon-lg text-gray-500 p-3 bg-gray-50 rounded-full">
                  {card.icon}
                </div>
              </div>
              <div className="mt-4 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-red-600 rounded-full transition-all duration-500" 
                  style={{width: `${70 + index * 10}%`}}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Portfolio Holdings Table - Enhanced HSBC Professional Style */}
      <div className="hsbc-card shadow-lg hover:shadow-xl transition-all duration-300">
        <div className="p-6 border-b border-gray-200 bg-gray-50">
          <h2 className="banking-heading text-xl font-semibold">Portfolio Holdings</h2>
          <p className="banking-caption text-gray-600">Manage your investment portfolio</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="banking-table w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="banking-table th py-4 text-base">Asset</th>
                <th className="banking-table th py-4 text-base">Type</th>
                <th className="banking-table th py-4 text-base">Quantity</th>
                <th className="banking-table th py-4 text-base">Price</th>
                <th className="banking-table th py-4 text-base">Total Value</th>
                <th className="banking-table th py-4 text-base">Purchase Date</th>
                <th className="banking-table th py-4 text-base">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, index) => {
                const totalValue = item.quantity * item.purchasePrice;
                const isEditing = editingId === item._id;
                
                return (
                  <tr key={item._id || index} className="banking-table tr hover:bg-gray-50 transition-colors duration-200">
                    <td className="banking-table td py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow duration-300">
                          <span className="text-base">
                            {item.type === 'stock' && '📈'}
                            {item.type === 'bond' && '🏛️'}
                            {item.type === 'crypto' && '₿'}
                            {item.type === 'mutual_fund' && '📊'}
                            {item.type === 'etf' && '🎯'}
                            {item.type === 'real_estate' && '🏠'}
                            {item.type === 'commodity' && '🥇'}
                            {!['stock', 'bond', 'crypto', 'mutual_fund', 'etf', 'real_estate', 'commodity'].includes(item.type) && '💼'}
                          </span>
                        </div>
                        <div>
                          {isEditing ? (
                            <input
                              type="text"
                              className="hsbc-input text-base p-2 border-2 focus:border-red-500 focus:ring-2 focus:ring-red-200"
                              value={editData.name}
                              onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                            />
                          ) : (
                            <div>
                              <p className="banking-body font-semibold text-base">{item.name || 'Unknown Asset'}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    
                    <td className="banking-table td py-4">
                      <span className="status-neutral px-3 py-1 rounded-full text-sm font-medium">
                        {(item.type || 'N/A').replace('_', ' ').toUpperCase()}
                      </span>
                    </td>
                    
                    <td className="banking-table td py-4">
                      {isEditing ? (
                        <input
                          type="number"
                          className="hsbc-input text-base p-2 w-24 border-2 focus:border-red-500 focus:ring-2 focus:ring-red-200"
                          value={editData.quantity}
                          onChange={(e) => setEditData({ ...editData, quantity: e.target.value })}
                        />
                      ) : (
                        <span className="banking-body font-medium text-base">{item.quantity}</span>
                      )}
                    </td>
                    
                    <td className="banking-table td py-4">
                      {isEditing ? (
                        <input
                          type="number"
                          className="hsbc-input text-base p-2 w-28 border-2 focus:border-red-500 focus:ring-2 focus:ring-red-200"
                          value={editData.purchasePrice}
                          onChange={(e) => setEditData({ ...editData, purchasePrice: e.target.value })}
                        />
                      ) : (
                        <span className="currency-amount text-base">
                          ${(item.purchasePrice || 0).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                        </span>
                      )}
                    </td>
                    
                    <td className="banking-table td py-4">
                      <span className="currency-amount hsbc-text-primary font-semibold text-base">
                        ${totalValue.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                      </span>
                    </td>
                    
                    <td className="banking-table td py-4">
                      <span className="banking-caption text-base">
                        {item.purchaseDate ? new Date(item.purchaseDate).toLocaleDateString() : 'N/A'}
                      </span>
                    </td>
                    
                    <td className="banking-table td py-4">
                      <div className="flex items-center space-x-3">
                        {isEditing ? (
                          <button
                            onClick={() => handleSave(item._id)}
                            className="hsbc-button hsbc-button-primary text-sm px-3 py-2 hover:scale-105 transition-transform duration-300 shadow-sm hover:shadow-md"
                            disabled={loading}
                          >
                            {loading ? 'Saving...' : 'Save'}
                          </button>
                        ) : (
                          <button
                            onClick={() => handleEdit(item)}
                            className="hsbc-button hsbc-button-secondary text-sm px-3 py-2 hover:scale-105 transition-transform duration-300 shadow-sm hover:shadow-md"
                          >
                            Edit
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(item._id)}
                          className="hsbc-button bg-red-50 text-red-600 hover:bg-red-100 text-sm px-3 py-2 hover:scale-105 transition-transform duration-300 shadow-sm hover:shadow-md"
                          disabled={loading}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        {/* Enhanced Add New Investment Button */}
        <div className="p-8 border-t border-gray-200 bg-gray-50 hover:bg-gray-100 transition-colors duration-300">
          <button className="hsbc-button hsbc-button-primary px-6 py-3 text-base font-medium hover:scale-105 transition-transform duration-300 shadow-md hover:shadow-lg flex items-center">
            <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
            Add New Investment
          </button>
        </div>
      </div>
    </div>
  );
};

export default PortfolioTable;


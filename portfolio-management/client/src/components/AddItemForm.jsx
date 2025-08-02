import React, { useState } from 'react';
import { portfolioAPI } from '../api';
import { toast } from 'react-toastify';
import './EnhancedElements.css';

const AddItemForm = ({ onItemAdded }) => {
  const [formData, setFormData] = useState({
    name: '',
    type: 'stock',
    quantity: '',
    purchasePrice: '',
    purchaseDate: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const assetTypes = ['stock', 'bond', 'crypto', 'mutual_fund', 'etf', 'real_estate', 'commodity'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    const today = new Date();
    const todayString = today.toISOString().split('T')[0];
    const errors = [];
    const fieldErrorsObj = {};
    
    // Validate asset name
    if (!formData.name.trim()) {
      errors.push('Asset name is required');
      fieldErrorsObj.name = true;
    }
    
    // Validate quantity and price
    const quantity = parseFloat(formData.quantity);
    const price = parseFloat(formData.purchasePrice);
    
    if (isNaN(quantity) || quantity <= 0) {
      errors.push('Quantity must be a valid number greater than 0');
      fieldErrorsObj.quantity = true;
    }
    
    if (isNaN(price) || price <= 0) {
      errors.push('Purchase Price must be a valid number greater than 0');
      fieldErrorsObj.purchasePrice = true;
    }
    
    // Validate purchase date (not in the future)
    if (!formData.purchaseDate) {
      errors.push('Purchase date is required');
      fieldErrorsObj.purchaseDate = true;
    } else {
      const purchaseDate = new Date(formData.purchaseDate + 'T00:00:00');
      const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
      
      if (purchaseDate > todayStart) {
        errors.push('Purchase date cannot be in the future');
        fieldErrorsObj.purchaseDate = true;
      }
    }
    
    setFieldErrors(fieldErrorsObj);
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    console.log('Form submitted with data:', formData);
    
    // Validate form before submission
    const validationErrors = validateForm();
    console.log('Validation errors:', validationErrors);
    
    if (validationErrors.length > 0) {
      validationErrors.forEach(error => toast.error(error));
      console.log('Validation failed, stopping submission');
      return;
    } else {
      setFieldErrors({}); // Clear field errors on successful validation
    }
    
    console.log('Validation passed, proceeding with submission');

    setLoading(true);

    try {
      const dataToSubmit = {
        ...formData,
        name: formData.name.trim(), // Trim whitespace
        quantity: parseFloat(formData.quantity),
        purchasePrice: parseFloat(formData.purchasePrice)
      };

      await portfolioAPI.addItem(dataToSubmit);
      
      // Show success message
      toast.success(`Successfully added ${formData.name} to your portfolio!`);
      
      // Reset form
      setFormData({
        name: '',
        type: 'stock',
        quantity: '',
        purchasePrice: '',
        purchaseDate: ''
      });

      // Notify parent component
      if (onItemAdded) {
        onItemAdded();
      }
    } catch (err) {
      const errorMessage = err.response?.data?.error || err.message || 'Failed to add item';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Check if form is valid
  const isFormValid = formData.name.trim() && 
                     formData.quantity && 
                     formData.purchasePrice && 
                     formData.purchaseDate &&
                     parseFloat(formData.quantity) > 0 &&
                     parseFloat(formData.purchasePrice) > 0;

  return (
    <div className="enhanced-div p-6 shadow-lg hover:shadow-xl transition-all duration-300">
      <div className="mb-6">
        <h2 className="enhanced-h2 flex items-center text-2xl font-bold">
          <svg className="icon-md mr-3" fill="currentColor" viewBox="0 0 20 20" style={{color: '#db0011'}}>
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          Add New Portfolio Item
        </h2>
        <p className="text-gray-600 text-lg mt-2">
          Fill in the details to add a new investment to your portfolio
        </p>
      </div>
      
      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-4 mb-6 shadow-sm">
          <div className="flex items-center">
            <svg className="w-6 h-6 text-red-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <p className="text-red-700 text-base font-medium">{error}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* Asset Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <div className="flex items-center">
              <svg className="w-4 h-4 mr-1.5 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm0 2h12v8H4V6z" clipRule="evenodd" />
              </svg>
              Asset Name *
            </div>
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`enhanced-input w-full ${
              fieldErrors.name ? 'border-red-300 bg-red-50' : ''
            }`}
            placeholder="e.g., Apple Inc., Bitcoin"
          />
          {fieldErrors.name && (
            <p className="text-red-600 text-xs mt-1">Asset name is required</p>
          )}
        </div>

        {/* Asset Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <div className="flex items-center">
              <svg className="w-4 h-4 mr-1.5 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M17.707 9.293a1 1 0 010 1.414l-7 7a1 1 0 01-1.414 0l-7-7A.997.997 0 012 10V5a3 3 0 013-3h5c.256 0 .512.098.707.293l7 7zM5 6a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
              </svg>
              Asset Type *
            </div>
          </label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="enhanced-select w-full"
          >
            {assetTypes.map(type => (
              <option key={type} value={type}>
                {type.replace('_', ' ').toUpperCase()}
              </option>
            ))}
          </select>
        </div>

        {/* Quantity */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <div className="flex items-center">
              <svg className="w-4 h-4 mr-1.5 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
              </svg>
              Quantity *
            </div>
          </label>
          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            step="0.001"
            className={`enhanced-input w-full ${
              fieldErrors.quantity ? 'border-red-300 bg-red-50' : ''
            }`}
            placeholder="0.00"
          />
          {fieldErrors.quantity && (
            <p className="text-red-600 text-xs mt-1">Quantity must be greater than 0</p>
          )}
        </div>

        {/* Purchase Price */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <div className="flex items-center">
              <svg className="w-4 h-4 mr-1.5 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
              </svg>
              Purchase Price *
            </div>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="text-gray-500 text-sm">$</span>
            </div>
            <input
              type="number"
              name="purchasePrice"
              value={formData.purchasePrice}
              onChange={handleChange}
              step="0.01"
              className={`enhanced-input w-full pl-8 ${
                fieldErrors.purchasePrice ? 'border-red-300 bg-red-50' : ''
              }`}
              placeholder="0.00"
            />
          </div>
          {fieldErrors.purchasePrice && (
            <p className="text-red-600 text-xs mt-1">Purchase price must be greater than 0</p>
          )}
        </div>

        {/* Purchase Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <div className="flex items-center">
              <svg className="w-4 h-4 mr-1.5 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
              </svg>
              Purchase Date *
            </div>
          </label>
          <input
            type="date"
            name="purchaseDate"
            value={formData.purchaseDate}
            onChange={handleChange}
            className={`enhanced-input w-full ${
              fieldErrors.purchaseDate ? 'border-red-300 bg-red-50' : ''
            }`}
          />
          {fieldErrors.purchaseDate && (
            <p className="text-red-600 text-xs mt-1">Purchase date cannot be in the future</p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading || !isFormValid}
          className={`enhanced-button w-full flex items-center justify-center ${
            loading || !isFormValid
              ? 'opacity-50 cursor-not-allowed'
              : ''
          }`}
          style={loading || !isFormValid ? {background: 'linear-gradient(45deg, #9ca3af, #6b7280)'} : {}}
        >
          {loading ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Adding...
            </>
          ) : (
            <>
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              Add Item
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default AddItemForm;

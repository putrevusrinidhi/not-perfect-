import React from 'react';
import { Bar, Pie } from 'react-chartjs-2';
import '../chartSetup';
import { hsbcColors, commonChartOptions, currencyFormatter, percentFormatter } from '../chartSetup';

const PortfolioChart = ({ items }) => {
  // Function to prepare data for the bar chart
  const getDataForChart = () => {
    const assetsByType = items.reduce((acc, item) => {
      acc[item.type] = acc[item.type] ? acc[item.type] + item.quantity * item.purchasePrice : item.quantity * item.purchasePrice;
      return acc;
    }, {});

    const labels = Object.keys(assetsByType);
    const data = Object.values(assetsByType);
    
    // Use colors from the imported HSBC palette
    const backgroundColors = hsbcColors.slice(0, labels.length);
    const borderColors = backgroundColors.map(color => color);
    
    return {
      labels,
      datasets: [
        {
          label: 'Portfolio Value by Asset Type',
          backgroundColor: backgroundColors.map(color => color + 'E6'), // 90% opacity
          borderColor: borderColors,
          borderWidth: 2,
          borderRadius: 4,
          data: data,
          hoverBackgroundColor: backgroundColors.map(color => color),
          hoverBorderColor: borderColors,
          hoverBorderWidth: 3,
          barThickness: 'flex',
          maxBarThickness: 50,
          minBarLength: 5
        }
      ]
    };
  };

  if (!items || items.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-black mb-4">Portfolio Distribution</h2>
        <div className="text-center py-12 text-gray-500">
          <div className="w-12 h-12 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
            </svg>
          </div>
          <p className="text-sm">No data available for chart visualization.</p>
          <p className="text-xs mt-1">Add some portfolio items to see the distribution!</p>
        </div>
      </div>
    );
  }


  const assetsByType = items.reduce((acc, item) => {
    acc[item.type] = acc[item.type] ? acc[item.type] + item.quantity * item.purchasePrice : item.quantity * item.purchasePrice;
    return acc;
  }, {});

  const hsbcColorsForPie = [
    '#db0011', '#7e0068', '#555555', '#ee1c25',
    '#a7a9ac', '#58595b', '#242424', '#8b8c8e',
    '#e6e7e8', '#c1c2c3'
  ];

  const pieData = {
    labels: Object.keys(assetsByType),
    datasets: [
      {
        data: Object.values(assetsByType),
        backgroundColor: hsbcColorsForPie,
        hoverBackgroundColor: hsbcColorsForPie.map(color => color + 'CC')
      }
    ]
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-102">
      <h2 className="text-xl font-semibold text-black mb-4 pl-2 border-l-4 border-red-600 flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" />
        </svg>
        Portfolio Distribution
      </h2>
      <div className="h-96 transition-all duration-300 transform hover:scale-102 hover:translate-y-[-5px]">
        <Bar 
          data={getDataForChart()}
          options={{
            ...commonChartOptions,
            plugins: {
              ...commonChartOptions.plugins,
              legend: {
                display: false
              },
              tooltip: {
                ...commonChartOptions.plugins.tooltip,
                backgroundColor: 'rgba(0, 0, 0, 0.85)',
                titleColor: '#fff',
                bodyColor: '#fff',
                borderColor: '#444',
                callbacks: {
                  label: function(context) {
                    let label = context.dataset.label || '';
                    if (label) {
                      label += ': ';
                    }
                    if (context.parsed.y !== null) {
                      label += currencyFormatter.format(context.parsed.y);
                    }
                    return label;
                  }
                }
              }
            },
            scales: {
              ...commonChartOptions.scales,
              x: {
                ...commonChartOptions.scales.x,
                ticks: {
                  ...commonChartOptions.scales.x.ticks,
                  color: '#333',
                  font: {
                    size: 13,
                    weight: 'medium'
                  }
                }
              },
              y: {
                ...commonChartOptions.scales.y,
                grid: {
                  color: 'rgba(0, 0, 0, 0.05)',
                  drawBorder: false
                },
                ticks: {
                  ...commonChartOptions.scales.y.ticks,
                  color: '#333',
                  font: {
                    size: 13
                  },
                  callback: function(value) {
                    return new Intl.NumberFormat('en-US', { 
                      style: 'currency', 
                      currency: 'USD', 
                      notation: 'compact',
                      compactDisplay: 'short'
                    }).format(value);
                  }
                }
              }
            }
          }}
        />
      </div>
      
      <div className="mt-8 h-80 transition-all duration-300 transform hover:scale-105 hover:translate-y-[-5px]">
        <h3 className="text-lg font-medium text-gray-800 mb-4 pl-2 border-l-4 border-purple-600 flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
          </svg>
          Asset Type Distribution
        </h3>
        <div className="flex items-center justify-center h-64">
          <div className="w-64 h-64 transition-all duration-300 hover:w-72 hover:h-72">
            <Pie 
              data={pieData} 
              options={{
                ...commonChartOptions,
                plugins: {
                  ...commonChartOptions.plugins,
                  legend: {
                    position: 'right',
                    labels: {
                      font: {
                        size: 13,
                        weight: 'medium'
                      },
                      color: '#333',
                      padding: 15,
                      usePointStyle: true,
                      boxWidth: 10
                    }
                  },
                  tooltip: {
                    ...commonChartOptions.plugins.tooltip,
                    backgroundColor: 'rgba(0, 0, 0, 0.85)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: '#444',
                    callbacks: {
                      label: function(context) {
                        const label = context.label || '';
                        const value = context.parsed || 0;
                        const total = context.dataset.data.reduce((acc, data) => acc + data, 0);
                        const percentage = Math.round((value / total) * 100);
                        return `${label}: ${percentage}% (${currencyFormatter.format(value)})`;
                      }
                    }
                  }
                },
                cutout: '65%',
                elements: {
                  arc: {
                    borderWidth: 2,
                    borderColor: '#fff'
                  }
                }
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioChart;


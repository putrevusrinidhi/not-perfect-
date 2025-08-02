import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
  RadialLinearScale,
  Filler,
  TimeScale,
  SubTitle,
  Colors
} from 'chart.js';
import { easing } from 'chart.js/helpers';

// Register all required Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
  RadialLinearScale,
  Filler,
  TimeScale,
  SubTitle,
  Colors
);

// Set global defaults for all charts
ChartJS.defaults.font.family = "'Source Sans Pro', sans-serif";
ChartJS.defaults.font.size = 13;
ChartJS.defaults.color = '#4B5563';
ChartJS.defaults.responsive = true;
ChartJS.defaults.maintainAspectRatio = false;

// Enhanced tooltip styling
ChartJS.defaults.plugins.tooltip.backgroundColor = 'rgba(255, 255, 255, 0.95)';
ChartJS.defaults.plugins.tooltip.titleColor = '#1F2937';
ChartJS.defaults.plugins.tooltip.bodyColor = '#4B5563';
ChartJS.defaults.plugins.tooltip.borderColor = '#E5E7EB';
ChartJS.defaults.plugins.tooltip.borderWidth = 1;
ChartJS.defaults.plugins.tooltip.padding = 12;
ChartJS.defaults.plugins.tooltip.cornerRadius = 8;
ChartJS.defaults.plugins.tooltip.titleFont = { weight: 'bold', size: 14 };
ChartJS.defaults.plugins.tooltip.bodyFont = { size: 13 };
ChartJS.defaults.plugins.tooltip.displayColors = true;
ChartJS.defaults.plugins.tooltip.boxPadding = 6;

// Enhanced legend styling
ChartJS.defaults.plugins.legend.labels.usePointStyle = true;
ChartJS.defaults.plugins.legend.labels.pointStyleWidth = 10;
ChartJS.defaults.plugins.legend.labels.padding = 15;
ChartJS.defaults.plugins.legend.labels.font = { weight: 'medium' };

// Animation defaults
ChartJS.defaults.animation.duration = 1500;
ChartJS.defaults.animation.easing = 'easeOutQuart';

// HSBC color palette
export const hsbcColors = [
  '#db0011', // HSBC Red
  '#7e0068', // HSBC Purple
  '#2d2282', // HSBC Blue
  '#006641', // HSBC Green
  '#555555', // HSBC Dark Grey
  '#ee1c25', // HSBC Bright Red
  '#a7a9ac', // HSBC Light Grey
  '#58595b', // HSBC Medium Grey
  '#242424', // HSBC Black
  '#8b8c8e', // HSBC Silver
  '#e6e7e8', // HSBC Light Silver
  '#c1c2c3'  // HSBC Medium Silver
];

// Common chart options for reuse
export const commonChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top',
      align: 'start',
      labels: {
        boxWidth: 12,
        boxHeight: 12,
        padding: 15,
        font: {
          size: 13,
          weight: 'medium'
        }
      }
    },
    tooltip: {
      intersect: false,
      mode: 'index',
      caretPadding: 8
    }
  },
  interaction: {
    mode: 'nearest',
    axis: 'x',
    intersect: false
  },
  hover: {
    mode: 'nearest',
    intersect: false
  },
  scales: {
    x: {
      grid: {
        display: false,
        drawBorder: false
      },
      ticks: {
        padding: 10,
        font: {
          size: 12
        }
      }
    },
    y: {
      grid: {
        color: 'rgba(107, 114, 128, 0.1)',
        drawBorder: false
      },
      ticks: {
        padding: 10,
        font: {
          size: 12
        }
      },
      beginAtZero: true
    }
  },
  elements: {
    line: {
      tension: 0.4
    },
    point: {
      radius: 4,
      hoverRadius: 6
    },
    bar: {
      borderWidth: 1,
      borderRadius: 4
    },
    arc: {
      borderWidth: 1,
      borderColor: '#fff'
    }
  },
  layout: {
    padding: 10
  },
  animation: {
    animateScale: true,
    animateRotate: true
  }
};

// Currency formatter for chart labels
export const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0
});

// Percentage formatter for chart labels
export const percentFormatter = new Intl.NumberFormat('en-US', {
  style: 'percent',
  minimumFractionDigits: 1,
  maximumFractionDigits: 1
});

import React from "react";
import { Bar } from "react-chartjs-2";
import { useAppContext } from "../../contexts/AppApi";

const BarChartComponent = ({ title, labels, data }) => {
  const { themeToggle } = useAppContext();

  // Enhanced theme colors with improved light theme aesthetics
  const themeColors = {
    primary: "#00b7a7", // Teal from your WalPital logo
    secondary: "#3b82f6", // Blue (matching your blue-600 StatCard)
    success: "#22c55e", // Green (matching your green-500 StatCard)
    background: {
      light: "#F0FFF0",
      dark: "#1e293b", // slate-800
    },
    text: {
      light: "#334155", // slate-700
      dark: "#f1f5f9", // slate-100
    },
    border: {
      light: "#e2e8f0", // slate-200 - slightly darker for better visibility
      dark: "#334155", // slate-700
    },
    grid: {
      light: "rgba(226, 232, 240, 0.4)", // More subtle grid lines for light theme
      dark: "rgba(71, 85, 105, 0.3)",
    },
  };

  // Enhanced gradient colors for more appealing visuals
  const getGradient = (ctx) => {
    const gradient = ctx.createLinearGradient(0, 0, 0, 300);

    if (themeToggle) {
      // Dark theme gradient
      gradient.addColorStop(0, `${themeColors.primary}E6`); // 90% opacity
      gradient.addColorStop(1, `${themeColors.primary}33`); // 20% opacity
    } else {
      // Light theme gradient
      gradient.addColorStop(0, `${themeColors.primary}CC`); // 80% opacity
      gradient.addColorStop(1, `${themeColors.primary}66`); // 40% opacity
    }

    return gradient;
  };

  // Chart data configuration with enhanced visuals
  const chartData = {
    labels: labels,
    datasets: [
      {
        label: title || "Data",
        data: data,
        backgroundColor: function (context) {
          const chart = context.chart;
          const { ctx, chartArea } = chart;

          if (!chartArea) {
            // This happens when the chart is not visible yet
            return themeToggle
              ? `${themeColors.primary}CC`
              : `${themeColors.primary}B3`;
          }

          return getGradient(ctx);
        },
        borderColor: themeColors.primary,
        borderWidth: themeToggle ? 1.5 : 1,
        borderRadius: 6, // Slightly more rounded corners
        barThickness: "flex",
        maxBarThickness: 38, // Slightly wider bars
        hoverBackgroundColor: themeToggle
          ? `${themeColors.primary}E6`
          : themeColors.primary,
        hoverBorderColor: themeColors.primary,
        hoverBorderWidth: 2,
      },
    ],
  };

  // Enhanced Chart.js options
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: title || "Bar Chart",
        color: themeToggle ? themeColors.text.dark : themeColors.text.light,
        font: {
          size: 16,
          weight: "600",
          family: "'Inter', sans-serif",
        },
        padding: {
          top: 10,
          bottom: 20,
        },
      },
      tooltip: {
        backgroundColor: themeToggle
          ? themeColors.background.dark
          : themeColors.background.light,
        titleColor: themeToggle
          ? themeColors.text.dark
          : themeColors.text.light,
        bodyColor: themeToggle ? themeColors.text.dark : themeColors.text.light,
        borderColor: themeToggle
          ? themeColors.border.dark
          : themeColors.border.light,
        borderWidth: 1,
        padding: 12,
        cornerRadius: 6,
        boxPadding: 6,
        usePointStyle: true,
        callbacks: {
          label: (context) => {
            // Format numbers with commas and dollar sign
            return `${context.dataset.label}: $${context.raw.toLocaleString()}`;
          },
          // Add a subtle footer
          footer: (tooltipItems) => {
            return "";
          },
        },
        // Add subtle shadow to tooltip in light mode
        bodyFont: {
          family: "'Inter', sans-serif",
        },
        titleFont: {
          family: "'Inter', sans-serif",
          weight: "bold",
        },
        // Enhance tooltip appearance with displayColors
        displayColors: false,
      },
    },
    scales: {
      x: {
        title: {
          display: false,
        },
        grid: {
          display: false,
        },
        ticks: {
          color: themeToggle ? themeColors.text.dark : themeColors.text.light,
          font: {
            size: 12,
            family: "'Inter', sans-serif",
          },
          maxRotation: 0,
          autoSkip: true,
          autoSkipPadding: 10,
        },
        border: {
          color: themeToggle
            ? themeColors.border.dark
            : themeColors.border.light,
          width: themeToggle ? 1 : 1.5, // Slightly thicker border in light mode
        },
      },
      y: {
        title: {
          display: false,
        },
        beginAtZero: true,
        grid: {
          color: themeToggle ? themeColors.grid.dark : themeColors.grid.light,
          drawBorder: false,
          lineWidth: themeToggle ? 1 : 1.5, // Thicker grid lines in light mode
        },
        ticks: {
          color: themeToggle ? themeColors.text.dark : themeColors.text.light,
          font: {
            size: 12,
            family: "'Inter', sans-serif",
          },
          padding: 8, // More padding for better readability
          stepSize: Math.ceil(Math.max(...(data || [0])) / 5),
          callback: (value) => {
            // Format with dollar sign and commas for thousands
            if (value >= 1000) {
              return `${(value / 1000).toFixed(value % 1000 === 0 ? 0 : 1)}k`;
            }
            return `${value.toLocaleString()}`;
          },
        },
        border: {
          dash: themeToggle ? [4, 4] : [6, 4], // Longer dashes in light mode
          color: themeToggle ? themeColors.grid.dark : themeColors.grid.light,
        },
      },
    },
    animation: {
      duration: 1000, // Slightly longer for smoother animation
      easing: "easeOutQuart",
      delay: (context) => {
        // Staggered animation for each bar
        return context.dataIndex * 50;
      },
    },
    layout: {
      padding: {
        left: 8,
        right: 16,
        top: 2,
        bottom: 8,
      },
    },
    interaction: {
      mode: "index",
      intersect: false,
    },
  };

  return (
    <div className="w-full bg-white dark:bg-slate-800 rounded-lg shadow-sm border-2 border-slate-100 dark:border-slate-700 transition-all duration-300 ">
      <div className="p-4">
        {/* Container with fixed height and max-width constraint */}
        <div className="h-64 md:h-72 w-full max-w-5xl mx-auto overflow-hidden">
          <Bar data={chartData} options={options} />
        </div>
      </div>
    </div>
  );
};

export default BarChartComponent;

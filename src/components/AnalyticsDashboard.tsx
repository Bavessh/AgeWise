import { useMemo } from 'react';
import { Pie, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  LogarithmicScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { AgeStats } from '../types';
import { BarChart2, PieChart, Info, Heart } from 'lucide-react';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  LogarithmicScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

interface AnalyticsDashboardProps {
  stats: AgeStats;
  darkMode: boolean;
}

export default function AnalyticsDashboard({ stats, darkMode }: AnalyticsDashboardProps) {
  const yearsLived = stats.years;
  const averageLifespan = 80;
  const yearsRemaining = Math.max(0, averageLifespan - yearsLived);

  // Dynamic style parameters based on theme
  const gridColor = darkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)';
  const labelColor = darkMode ? '#E2E8F0' : '#334155';
  const tickColor = darkMode ? '#94A3B8' : '#64748B';

  // Pie Chart: "My Life Journey"
  const pieData = useMemo(() => {
    return {
      labels: ['Years Lived', 'Years Remaining (Est.)'],
      datasets: [
        {
          data: [yearsLived, yearsRemaining],
          backgroundColor: ['#7C3AED', '#06B6D4'], // Purple and Cyan
          borderColor: darkMode ? '#0f172a' : '#ffffff',
          borderWidth: 2,
          hoverOffset: 8,
        },
      ],
    };
  }, [yearsLived, yearsRemaining, darkMode]);

  const pieOptions = useMemo(() => {
    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom' as const,
          labels: {
            color: labelColor,
            font: {
              family: 'Inter, sans-serif',
              size: 11,
              weight: '500' as const,
            },
            padding: 20,
          },
        },
        tooltip: {
          padding: 12,
          backgroundColor: darkMode ? '#1e293b' : '#0f172a',
          titleFont: { family: 'Inter', size: 12, weight: 'bold' },
          bodyFont: { family: 'Inter', size: 12 },
          cornerRadius: 12,
          callbacks: {
            label: (context: any) => {
              const label = context.label || '';
              const value = context.parsed || 0;
              const total = yearsLived + yearsRemaining;
              const percentage = ((value / total) * 100).toFixed(1);
              return ` ${label}: ${value} years (${percentage}%)`;
            },
          },
        },
      },
      animation: {
        animateRotate: true,
        animateScale: true,
        duration: 1200,
      },
    };
  }, [labelColor, darkMode, yearsLived, yearsRemaining]);

  // Bar Chart: "Life In Numbers"
  const barData = useMemo(() => {
    return {
      labels: ['Years', 'Months', 'Weeks', 'Days Lived'],
      datasets: [
        {
          label: 'Total Lived metrics',
          data: [stats.years, stats.totalMonths, stats.totalWeeks, stats.totalDays],
          backgroundColor: [
            '#4F46E5', // Indigo
            '#7C3AED', // Purple
            '#8B5CF6', // Medium Purple
            '#06B6D4', // Cyan
          ],
          borderRadius: 8,
          borderWidth: 0,
          barThickness: 'flex' as const,
          maxBarThickness: 45,
        },
      ],
    };
  }, [stats]);

  const barOptions = useMemo(() => {
    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false, // Hidden since categories are distinct
        },
        tooltip: {
          padding: 12,
          backgroundColor: darkMode ? '#1e293b' : '#0f172a',
          titleFont: { family: 'Inter', size: 12, weight: 'bold' },
          bodyFont: { family: 'Inter', size: 12 },
          cornerRadius: 12,
          callbacks: {
            label: (context: any) => {
              const value = context.parsed.y || 0;
              return ` Lived: ${value.toLocaleString()}`;
            },
          },
        },
      },
      scales: {
        x: {
          grid: {
            display: false,
          },
          ticks: {
            color: tickColor,
            font: {
              family: 'Inter, sans-serif',
              size: 11,
              weight: '500' as const,
            },
          },
        },
        y: {
          type: 'logarithmic' as const, // Log scale to handle massive difference between years (e.g. 25) and days (e.g. 9000)
          grid: {
            color: gridColor,
          },
          ticks: {
            color: tickColor,
            callback: (value: any) => {
              return value.toLocaleString();
            },
            font: {
              family: 'JetBrains Mono, monospace',
              size: 9,
            },
          },
        },
      },
      animation: {
        duration: 1200,
        easing: 'easeOutQuart' as const,
      },
    };
  }, [gridColor, tickColor, darkMode]);

  return (
    <div className="grid gap-6 md:grid-cols-2" id="analytics-dashboard-grid">
      {/* Card A: Pie Chart "My Life Journey" */}
      <div className="flex flex-col rounded-2xl border border-slate-200/80 bg-white/60 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 dark:border-white/10 dark:bg-white/5">
        <div className="flex items-center gap-3 mb-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
            <PieChart className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-sans text-lg font-bold text-slate-900 dark:text-white">
              My Life Journey
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Years lived vs. estimated years remaining (Avg. lifespan: 80)
            </p>
          </div>
        </div>

        {/* Chart Canvas Wrap */}
        <div key={`pie-${darkMode ? 'dark' : 'light'}-${yearsLived}`} className="relative flex-grow min-h-[300px] flex items-center justify-center">
          <Pie data={pieData} options={pieOptions} />
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/30 p-3 text-xs text-slate-500 dark:text-slate-400">
          <Info className="h-4 w-4 text-purple-500 flex-shrink-0 mt-0.5" />
          <p>
            An average lifespan of <strong>80 years</strong> equates to <strong>29,220 days</strong>. Use this overview as a gentle reminder to make every single day count!
          </p>
        </div>
      </div>

      {/* Card B: Bar Chart "Life In Numbers" */}
      <div className="flex flex-col rounded-2xl border border-slate-200/80 bg-white/60 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 dark:border-white/10 dark:bg-white/5">
        <div className="flex items-center gap-3 mb-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
            <BarChart2 className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-sans text-lg font-bold text-slate-900 dark:text-white">
              Life In Numbers
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Comparison of overall lifetime milestones lived so far
            </p>
          </div>
        </div>

        {/* Chart Canvas Wrap */}
        <div key={`bar-${darkMode ? 'dark' : 'light'}-${stats.years}-${stats.totalDays}`} className="relative flex-grow min-h-[300px] flex items-center justify-center">
          <Bar data={barData} options={barOptions} />
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/30 p-3 text-xs text-slate-500 dark:text-slate-400">
          <Heart className="h-4 w-4 text-rose-500 flex-shrink-0 mt-0.5" />
          <p>
            This chart uses a logarithmic scale to properly compare smaller metrics like <strong>years</strong> with vast values like <strong>total days lived</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import api from '../services/api';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const FeedbackTrendChart = () => {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    const fetchTrend = async () => {
      try {
        const { data } = await api.get('/analytics/feedback-trend');
        const labels = data.map(item => `${item._id.year}-${String(item._id.month).padStart(2, '0')}`);
        const counts = data.map(item => item.count);
        
        setChartData({
          labels,
          datasets: [
            {
              label: 'Feedback Frequency',
              data: counts,
              borderColor: 'rgba(236, 72, 153, 1)',
              backgroundColor: 'rgba(236, 72, 153, 0.2)',
              fill: true,
              tension: 0.3
            },
          ],
        });
      } catch (error) {
        console.error('Error fetching trend data', error);
      }
    };
    fetchTrend();
  }, []);

  const options = {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(255, 255, 255, 0.1)' },
        ticks: { stepSize: 1, color: '#94a3b8' }
      },
      x: {
        grid: { color: 'rgba(255, 255, 255, 0.1)' },
        ticks: { color: '#94a3b8' }
      }
    },
    plugins: {
      legend: {
        labels: { color: '#e2e8f0' }
      }
    }
  };

  return (
    <div className="chart-container" style={{ width: '100%', maxWidth: '600px' }}>
      <h3 style={{ textAlign: 'center', color: '#e2e8f0', marginBottom: '1rem' }}>Feedback Trend Over Time</h3>
      {chartData ? <Line data={chartData} options={options} /> : <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>Loading chart data...</p>}
    </div>
  );
};

export default FeedbackTrendChart;

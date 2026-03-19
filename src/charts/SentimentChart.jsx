import React, { useState, useEffect } from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import api from '../services/api';

ChartJS.register(ArcElement, Tooltip, Legend);

const SentimentChart = () => {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    const fetchSentiment = async () => {
      try {
        const { data } = await api.get('/analytics/course-sentiment');
        const labels = data.map(item => item._id);
        const counts = data.map(item => item.count);
        
        setChartData({
          labels,
          datasets: [
            {
              label: 'Sentiment Count',
              data: counts,
              backgroundColor: ['#10b981', '#f59e0b', '#ef4444'],
              borderWidth: 1,
              borderColor: 'rgba(255,255,255,0.1)'
            },
          ],
        });
      } catch (error) {
        console.error('Error fetching sentiment data', error);
      }
    };
    fetchSentiment();
  }, []);

  const options = {
    plugins: {
      legend: {
        labels: { color: '#e2e8f0' }
      }
    }
  };

  return (
    <div className="chart-container" style={{ width: '100%', maxWidth: '400px' }}>
      <h3 style={{ textAlign: 'center', color: '#e2e8f0', marginBottom: '1rem' }}>Course Sentiment</h3>
      {chartData ? <Pie data={chartData} options={options} /> : <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>Loading chart data...</p>}
    </div>
  );
};

export default SentimentChart;

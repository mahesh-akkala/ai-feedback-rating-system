import React, { useState, useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import api from '../services/api';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const RatingChart = () => {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    const fetchRatings = async () => {
      try {
        const { data } = await api.get('/analytics/course-ratings');
        const labels = data.map(item => item.courseName);
        const averages = data.map(item => item.averageRating);
        
        setChartData({
          labels,
          datasets: [
            {
              label: 'Average Course Rating',
              data: averages,
              backgroundColor: 'rgba(99, 102, 241, 0.8)',
              borderColor: 'rgba(99, 102, 241, 1)',
              borderWidth: 1,
            },
          ],
        });
      } catch (error) {
        console.error('Error fetching rating data', error);
      }
    };
    fetchRatings();
  }, []);

  const options = {
    scales: {
      y: {
        beginAtZero: true,
        max: 5,
        grid: { color: 'rgba(255, 255, 255, 0.1)' },
        ticks: { color: '#94a3b8' },
        title: {
          display: true,
          text: 'Rating (0-5)',
          color: '#e2e8f0'
        }
      },
      x: {
        grid: { color: 'rgba(255, 255, 255, 0.1)' },
        ticks: { color: '#94a3b8' }
      }
    },
    responsive: true,
    plugins: {
      legend: {
        labels: { color: '#e2e8f0' },
        position: 'top',
      },
    },
  };

  return (
    <div className="chart-container" style={{ width: '100%', maxWidth: '600px' }}>
      <h3 style={{ textAlign: 'center', color: '#e2e8f0', marginBottom: '1rem' }}>Average Ratings per Course</h3>
      {chartData ? <Bar data={chartData} options={options} /> : <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>Loading chart data...</p>}
    </div>
  );
};

export default RatingChart;

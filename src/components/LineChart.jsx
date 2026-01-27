import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from 'chart.js';

import { Line } from 'react-chartjs-2';

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

const LineChart = ({ data }) => {
  const labels = Object.keys(data.cases);

  return (
    <Line
      data={{
        labels: labels,

        datasets: [
          {
            label: 'Cases',
            data: Object.values(data.cases),
            borderColor: '#3b82f6',
            backgroundColor: '#3b82f6',
            tension: 0.4,
          },
          {
            label: 'Deaths',
            data: Object.values(data.deaths),
            borderColor: '#ef4444',
            backgroundColor: '#ef4444',
            tension: 0.4,
          },
          {
            label: 'Recovered',
            data: Object.values(data.recovered),
            borderColor: '#22c55e',
            backgroundColor: '#22c55e',
            tension: 0.4,
          },
        ],
      }}
    />
  );
};

export default LineChart;

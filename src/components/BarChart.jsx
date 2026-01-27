import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Legend,
  Tooltip,
} from 'chart.js';

import { Bar } from 'react-chartjs-2';

ChartJS.register(BarElement, CategoryScale, LinearScale, Legend, Tooltip);
const BarChart = ({ data }) => {
  const labels = Object.keys(data.cases);
  return (
    <Bar
      data={{
        labels: labels,

        datasets: [
          {
            label: 'Cases',
            data: Object.values(data.cases),
            backgroundColor: '#3b82f6',
          },
          {
            label: 'Deaths',
            data: Object.values(data.deaths),
            backgroundColor: '#ef4444',
          },
          {
            label: 'Recovered',
            data: Object.values(data.recovered),
            backgroundColor: '#22c55e',
          },
        ],
      }}
    />
  );
};

export default BarChart;

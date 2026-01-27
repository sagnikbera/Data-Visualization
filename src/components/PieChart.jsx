import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

// PieChart component
const PieChart = ({ data }) => {
  const lastIndex = Object.keys(data.cases).length - 1;

  return (
    <Pie
      data={{
        labels: ['Cases', 'Deaths', 'Recovered'],

        datasets: [
          {
            data: [
              Object.values(data.cases)[lastIndex],
              Object.values(data.deaths)[lastIndex],
              Object.values(data.recovered)[lastIndex],
            ],

            backgroundColor: ['#3b82f6', '#ef4444', '#22c55e'],
          },
        ],
      }}
    />
  );
};

export default PieChart;

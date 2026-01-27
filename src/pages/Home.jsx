import React, { useEffect, useState } from 'react';
import { fetchCovidData } from './../api/covidApi';
import BarChart from '../components/BarChart';
import LineChart from '../components/LineChart';
import PieChart from '../components/PieChart';

const Home = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchCovidData().then((res) => {
      setData(res);
    });
  }, []);

  if (!data) {
    return (
      <div className="flex justify-center items-center h-screen text-xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h bg-black text-white pt-6 pb-1">
      <h1 className="text-3xl font-bold mb-8 text-center">
        COVID-19 Dashboard
      </h1>

      {/* tp griDs  */}
      <div className="border border-dashed border-pink-400 rounded-2xl p-4">
        <h2 className="text-center mb-4">Bar Chart</h2>
        <BarChart data={data} />
      </div>

      {/* btm grids  */}
      <div className=" grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* graph  */}
        <div className="md:col-span-2 border border-dashed border-pink-400 rounded-xl p-4">
          <h2 className="text-center mb-4">Graph</h2>
          <LineChart data={data} />
        </div>
        {/* pie  */}
        <div>
          <h2 className="text-center mb-4">Pie Chart</h2>
          <PieChart data={data} />
        </div>
      </div>
    </div>
  );
};

export default Home;

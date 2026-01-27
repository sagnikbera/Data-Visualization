import axios from 'axios';

const url = 'https://disease.sh/v3/covid-19/historical/all?lastdays=10';

export const fetchCovidData = async () => {
  const res = axios.get(url);
  return (await res).data;
};

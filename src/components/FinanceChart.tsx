"use client";
import ResponseCache from "next/dist/server/response-cache";
import Image from "next/image";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

// #region Sample data
const data = [
  {
    name: "Jan",
    Income: 4000,
    expance: 2400
  },
  {
    name: "Feb",
    Income: 3000,
    expance: 1398
  },
  {
    name: "Mar",
    Income: 2000,
    expance: 9800
  },
  {
    name: "Apr",
    Income: 2780,
    expance: 3908
  },
  {
    name: "May",
    Income: 1890,
    expance: 4800
  },
  {
    name: "Jun",
    Income: 2390,
    expance: 3800
  },
  {
    name: "Jul",
    Income: 3490,
    expance: 4300
  },
  {
    name: "Aug",
    Income: 2000,
    expance: 9800
  },
  {
    name: "Sep",
    Income: 2780,
    expance: 3908
  },
  {
    name: "Oct",
    Income: 1890,
    expance: 4800
  },
  {
    name: "Nov",
    Income: 2390,
    expance: 3800
  },
  {
    name: "Dec",
    Income: 3490,
    expance: 4300
  }
];

const FinanceChart = () => {
  return (
    <div className='bg-white p-4 rounded-xl w-full h-full'>
      <div className='flex justify-between items-center'>
        <h1 className='text-lg font-semibold'>Finance</h1>
        <Image src='/moreDark.png' alt='' width={20} height={20} />
      </div>
      <ResponsiveContainer width='100%' height='90%'>
        <LineChart
          width={500}
          height={300}
          responsive
          data={data}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5
          }}>
          <CartesianGrid strokeDasharray='3 3' stroke='#ddd' />
          <XAxis
            dataKey='name'
            axisLine={false}
            tick={{ fill: "#d1d5db" }}
            tickLine={false}
            tickMargin={10}
          />
          <YAxis
            axisLine={false}
            tick={{ fill: "#d1d5db" }}
            tickLine={false}
            tickMargin={20}
          />
          <Tooltip
            contentStyle={{ borderRadius: "10px", borderColor: "lightgray" }}
          />
          <Legend
            align='center'
            verticalAlign='top'
            wrapperStyle={{ paddingTop: "10px", paddingBottom: "30px" }}
          />
          <Line
            type='monotone'
            dataKey='Income'
            stroke='#13df1a'
            strokeWidth={2}
          />
          <Line
            type='monotone'
            dataKey='expance'
            stroke='#f0107c'
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default FinanceChart;

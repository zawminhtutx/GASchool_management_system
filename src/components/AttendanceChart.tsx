"use client";
import Image from "next/image";
import {
  BarChart,
  Bar,
  Rectangle,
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
    name: "Mon",
    present: 60,
    absent: 40
  },
  {
    name: "Tue",
    present: 70,
    absent: 40
  },
  {
    name: "Wed",
    present: 90,
    absent: 40
  },
  {
    name: "Thu",
    present: 85,
    absent: 60
  },
  {
    name: "Fri",
    present: 95,
    absent: 50
  }
];

const AttendanceChart = () => {
  return (
    <div className='bg-white p-4 rounded-xl w-full h-full'>
      <div className='flex justify-between items-center'>
        <h1 className='text-lg font-semibold'>Attendance</h1>
        <Image src='/moreDark.png' alt='' width={20} height={20} />
      </div>
      <ResponsiveContainer width='100%' height='90%'>
        <BarChart width={500} height={300} barSize={20} data={data}>
          <CartesianGrid strokeDasharray='3 3' vertical={false} stroke='#ddd' />
          <XAxis
            dataKey='name'
            axisLine={false}
            tick={{ fill: "#d1d5db" }}
            tickLine={false}
          />
          <YAxis axisLine={false} tick={{ fill: "#d1d5db" }} tickLine={false} />
          <Tooltip
            contentStyle={{ borderRadius: "10px", borderColor: "lightgray" }}
          />
          <Legend
            align='left'
            verticalAlign='top'
            wrapperStyle={{ paddingTop: "20px", paddingBottom: "40px" }}
          />
          <Bar
            dataKey='present'
            fill='#FAE27C'
            radius={[10, 10, 0, 0]}
            legendType='circle'
          />
          <Bar
            dataKey='absent'
            fill='#C3EBFA'
            radius={[10, 10, 0, 0]}
            legendType='circle'
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AttendanceChart;

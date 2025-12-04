import Announcements from "@/components/Announcements";
import AttendanceChart from "@/components/AttendanceChart";
import CountChart from "@/components/CountChart";
import EventClander from "@/components/EventClander";
import FinanceChart from "@/components/FinanceChart";
import UserCard from "@/components/UserCard";

const AdminPage = () => {
  return (
    <div className='p-4 flex flex-col gap-4 md:flex-row'>
      {/* LEFT */}
      <div className='w-full lg:w-2/3 flex flex-col gap-4'>
        {/* USER CARDS */}
        <div className='flex gap-4 justify-between flex-wrap'>
          <UserCard type='students' />
          <UserCard type='teachers' />
          <UserCard type='classes' />
          <UserCard type='subjects' />
        </div>
        {/* MIDDLE CHART */}
        <div className='flex gap-4 flex-col lg:flex-row '>
          {/* COUNT CHART */}
          <div className='w-full lg:w-1/3 h-[450px]'>
            <CountChart />
          </div>
          {/* ATTENDANCE CART */}
          <div className='w-full lg:w-2/3 h-[450px]'>
            <AttendanceChart />
          </div>
        </div>
        {/* BOTTOM CHART*/}
        <div className="w-full h-[500px]">
          <FinanceChart />
        </div>
      </div>
      {/* RIGHT */}
      
      <div className='w-full lg:w-1/3 flex flex-col gap-4'>
        <EventClander />
        <Announcements/>
      </div>
    </div>
  );
};

export default AdminPage;

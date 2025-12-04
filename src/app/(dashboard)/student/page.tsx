"use client";

import Announcements from "@/components/Announcements";
import BigCalendar from "@/components/BigCalendar";
import EventClander from "@/components/EventClander";



const StudentPage = () => {
  return (
    <div className='flex p-4 gap-4 flex-col xl:flex-row'>
      {/* LEFT */}
      <div className='w-full xl:w-2/3'>
        <div className="h-full bg-white p-4 rounded-md">
          <h1 className="text-xl font-semibold">Schedule (A4)</h1>
          <BigCalendar/>
        </div>
      </div>
      {/* RIGHT */}
      <div className='w-full lg:w-1/3 flex flex-col gap-4'>
        <EventClander />
        <Announcements />
      </div>
    </div>
  );
};

export default StudentPage;

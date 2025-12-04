import Image from "next/image";

const Announcements = () => {
  return (
    <div className='bg-white p-4 rounded-md'>
      <div className='flex items-center justify-between'>
        <h1 className='font-semibold text-xl'>Announcements</h1>
        <span className='text-xs text-gray-300'>View All</span>
      </div>
      <div className='flex flex-col gap-4 mt-4'>
        <div className='bg-lamaSkyLight rounded-md p-4'>
          <div className='flex items-center justify-between'>
            <h2 className='font-medium'>Lorem ipsum dolor sit.</h2>
            <span className='text-xs text-gray-400 bg-white rounded-md px-1 py-1'>
              2025-12-02
            </span>
          </div>
          <p className='text-sm text-gray-400 pt-2'>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Illum
            maxime delectus inventore vitae similique.
          </p>
        </div>
        <div className='bg-lamaPurpleLight rounded-md p-4'>
          <div className='flex items-center justify-between'>
            <h2 className='font-medium'>Lorem ipsum dolor sit.</h2>
            <span className='text-xs text-gray-400 bg-white rounded-md px-1 py-1'>
              2025-12-02
            </span>
          </div>
          <p className='text-sm text-gray-400 pt-2'>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Illum
            maxime delectus inventore vitae similique.
          </p>
        </div>
        <div className='bg-lamaYellowLight rounded-md p-4'>
          <div className='flex items-center justify-between'>
            <h2 className='font-medium'>Lorem ipsum dolor sit.</h2>
            <span className='text-xs text-gray-400 bg-white rounded-md px-1 py-1'>
              2025-12-02
            </span>
          </div>
          <p className='text-sm text-gray-400 pt-2'>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Illum
            maxime delectus inventore vitae similique.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Announcements;

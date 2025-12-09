import CustomPagination from "@/components/CustomPagination";
import Table from "@/components/CustomTable";
import FormModel from "@/components/FormModel";
import TableSearch from "@/components/TableSearch";
import {   examsData,  role } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
type Exam = {
  id: string;
  subject: string;
  class: string;
  teacher: string;
  date: string;
  
};
const columns = [
 
  {
    header: "Subject Names",
    accessor: "subject",
  },

  {
    header: "Class",
    accessor: "class",
    className: "hidden lg:table-cell"
  },

  {
    header: "Teacher",
    accessor: "teacher",
    className: "hidden lg:table-cell"
  },
  {
    header: "Date",
    accessor: "date",
    className: "hidden lg:table-cell"
  },
  
  {
    header: "Action",
    accessor: "action"
  }
];
const ExamListPage = () => {
  const renderRow = (exam: Exam) => (
    <tr
      key={exam.id}
      className='border-b border-green-200 even:bg-slate-50 text-sm hover:bg-lamaPurpleLight'>
      <td className='flex items-center gap-4 p-4'>
        {exam.subject}
      </td>
      <td>{exam.class}</td>
      <td className='hidden md:table-cell'>{exam.teacher}</td>
      <td className='hidden md:table-cell'>{exam.date}</td>
      <td>
        <div className='flex items-center gap-2'>
          <Link href={`/list/clsses/${exam.id}`}>
            <button className='w-7 h-7 flex text-center justify-center rounded-full bg-lamaSky'>
              <Image src='/edit.png' alt='' width={16} height={16} className="pt-1 pb-1"/>
            </button>
          </Link>
          {role === "admin" && (
            // <button className='w-7 h-7 flex text-center justify-center rounded-full bg-lamaPurple'>
            //   <Image src='/delete.png' alt='' width={16} height={16} className="pt-1 pb-1"/>
            // </button>
            <FormModel table="exam" type="delete" id={exam.id} />
          )}
        </div>
      </td>
    </tr>
  );
  return (
    <div className='bg-white p-4 rounded-md flex-1 m-4 mt-0'>
      {/* TOP */}
      <div className='flex items-center justify-between'>
        <h1 className='hidden md:block text-lg font-semibold'>All Exams</h1>
        <div className='flex flex-col md:flex-row items-center gap-4  w-full md:w-auto'>
          {/* SEARCH */}
          <TableSearch />
          <div className='flex items-center gap-4 self-end'>
            <button className='w-8 h-8 flex items-center justify-center rounded-full bg-lamaYellow'>
              <Image src='/filter.png' alt='' width={14} height={14} />
            </button>
            <button className='w-8 h-8 flex items-center justify-center rounded-full bg-lamaYellow'>
              <Image src='/sort.png' alt='' width={14} height={14} />
            </button>
            {role === "admin" && (
              // <button className='w-8 h-8 flex items-center justify-center rounded-full bg-lamaYellow'>
              //   <Image src='/plus.png' alt='' width={14} height={14} />
              // </button>
              <FormModel table="exam" type="create" />
            )}
          </div>
        </div>
      </div>
      {/* LIST */}
      <Table columns={columns} renderRow={renderRow} data={examsData} />
      {/* PAGINATION */}
      <CustomPagination />
    </div>
  );
};

export default ExamListPage;

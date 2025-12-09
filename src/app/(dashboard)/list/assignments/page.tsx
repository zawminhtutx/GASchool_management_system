import CustomPagination from "@/components/CustomPagination";
import Table from "@/components/CustomTable";
import FormModel from "@/components/FormModel";
import TableSearch from "@/components/TableSearch";
import { assignmentsData, role } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
type Assignment = {
  id: string;
  subject: string;
  class: string;
  teacher: string;
  dueDate: string;
};
const columns = [
  {
    header: "Subject Names",
    accessor: "subject"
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
    header: "Due Date",
    accessor: "dueDate",
    className: "hidden lg:table-cell"
  },

  {
    header: "Action",
    accessor: "action"
  }
];
const AssignmentListPage = () => {
  const renderRow = (assignment: Assignment) => (
    <tr
      key={assignment.id}
      className='border-b border-green-200 even:bg-slate-50 text-sm hover:bg-lamaPurpleLight'>
      <td className='flex items-center gap-4 p-4'>{assignment.subject}</td>
      <td>{assignment.class}</td>
      <td className='hidden md:table-cell'>{assignment.teacher}</td>
      <td className='hidden md:table-cell'>{assignment.dueDate}</td>
      <td>
        <div className='flex items-center gap-2'>
          <Link href={`/list/clsses/${assignment.id}`}>
            <button className='w-7 h-7 flex text-center justify-center rounded-full bg-lamaSky'>
              <Image
                src='/edit.png'
                alt=''
                width={16}
                height={16}
                className='pt-1 pb-1'
              />
            </button>
          </Link>
          {role === "admin" && (
            // <button className='w-7 h-7 flex text-center justify-center rounded-full bg-lamaPurple'>
            //   <Image
            //     src='/delete.png'
            //     alt=''
            //     width={16}
            //     height={16}
            //     className='pt-1 pb-1'
            //   />
            // </button>
            <FormModel
              table="assignment"
              type="delete"
              id={assignment.id}
            />
          )}
        </div>
      </td>
    </tr>
  );
  return (
    <div className='bg-white p-4 rounded-md flex-1 m-4 mt-0'>
      {/* TOP */}
      <div className='flex items-center justify-between'>
        <h1 className='hidden md:block text-lg font-semibold'>
          All Assignments
        </h1>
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
              <FormModel table="assignment" type="create" />
            )}
          </div>
        </div>
      </div>
      {/* LIST */}
      <Table columns={columns} renderRow={renderRow} data={assignmentsData} />
      {/* PAGINATION */}
      <CustomPagination />
    </div>
  );
};

export default AssignmentListPage;

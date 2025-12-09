import CustomPagination from "@/components/CustomPagination";
import Table from "@/components/CustomTable";
import FormModel from "@/components/FormModel";
import TableSearch from "@/components/TableSearch";
import { parentsData, role } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
type Parent = {
  id: string;
  name: string;
  email?: string;
  students: string[];
  phone: string;
  address: string;
};
const columns = [
  {
    header: "Info",
    accessor: "info"
  },
  {
    header: "Student Names",
    accessor: "students",
    className: "hidden md:table-cell"
  },

  {
    header: "Phone",
    accessor: "phone",
    className: "hidden lg:table-cell"
  },

  {
    header: "Adress",
    accessor: "adress",
    className: "hidden lg:table-cell"
  },
  {
    header: "Action",
    accessor: "action"
  }
];
const ParentListPage = () => {
  const renderRow = (parent: Parent) => (
    <tr
      key={parent.id}
      className='border-b border-green-200 even:bg-slate-50 text-sm hover:bg-lamaPurpleLight'>
      <td className='flex items-center gap-4 p-4'>
        <div className='flex flex-col'>
          <h3 className='font-semibold'>{parent.name}</h3>
          <h4 className='text-xs text-gray-500'>{parent?.email}</h4>
        </div>
      </td>
      <td className='hidden md:table-cell'>{parent.students.join(", ")}</td>
      <td className='hidden md:table-cell'>{parent.phone}</td>
      <td className='hidden md:table-cell'>{parent.address}</td>
      <td>
        <div className='flex items-center gap-2'>
          <Link href={`/list/parents/${parent.id}`}>
            <button className='w-7 h-7 flex text-center justify-center rounded-full bg-lamaSky'>
              <Image src='/edit.png' alt='' width={16} height={16} className="pt-1 pb-1"/>
            </button>
          </Link>
          {role === "admin" && (
            // <button className='w-7 h-7 flex text-center justify-center rounded-full bg-lamaPurple'>
            //   <Image src='/delete.png' alt='' width={16} height={16} className="pt-1 pb-1"/>
            // </button>
            <FormModel table="parent" type="delete" id={parent.id} />
          )}
        </div>
      </td>
    </tr>
  );
  return (
    <div className='bg-white p-4 rounded-md flex-1 m-4 mt-0'>
      {/* TOP */}
      <div className='flex items-center justify-between'>
        <h1 className='hidden md:block text-lg font-semibold'>All Parents</h1>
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
              <FormModel table="parent" type="create" />
            )}
          </div>
        </div>
      </div>
      {/* LIST */}
      <Table columns={columns} renderRow={renderRow} data={parentsData} />
      {/* PAGINATION */}
      <CustomPagination />
    </div>
  );
};

export default ParentListPage;

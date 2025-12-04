import CustomPagination from "@/components/CustomPagination";
import Table from "@/components/CustomTable";
import FormModel from "@/components/FormModel";
import TableSearch from "@/components/TableSearch";
import { role, teachersData } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
type Teacher = {
  id: string;
  teacherId: string;
  name: string;
  email: string;
  photo: string;
  phone: string;
  subjects: string[];
  classes: string[];
  address: string;
};
const columns = [
  {
    header: "Info",
    accessor: "info"
  },
  {
    header: "Teacher ID",
    accessor: "teacherId",
    className: "hidden md:table-cell"
  },
  {
    header: "Subjects",
    accessor: "subjects",
    className: "hidden md:table-cell"
  },
  {
    header: "Classes",
    accessor: "classes",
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
const TeacherListPage = () => {
  const renderRow = (teacher: Teacher) => (
    <tr
      key={teacher.id}
      className='border-b border-green-200 even:bg-slate-50 text-sm hover:bg-lamaPurpleLight'>
      <td className='flex items-center gap-4 p-4'>
        <Image
          src={teacher.photo}
          alt=''
          width={40}
          height={40}
          className='md:hidden xl:block w-10 h-10 rounded-full object-cover'
        />
        <div className='flex flex-col'>
          <h3 className='font-semibold'>{teacher.name}</h3>
          <h4 className='text-xs text-gray-500'>{teacher?.email}</h4>
        </div>
      </td>
      <td className='hidden md:table-cell'>{teacher.teacherId}</td>
      <td className='hidden md:table-cell'>{teacher.subjects.join(", ")}</td>
      <td className='hidden md:table-cell'>{teacher.classes.join(", ")}</td>
      <td className='hidden md:table-cell'>{teacher.phone}</td>
      <td className='hidden md:table-cell'>{teacher.address}</td>
      <td>
        <div className='flex items-center gap-2'>
          <Link href={`/list/teachers/${teacher.id}`}>
            <button className='w-7 h-7 flex text-center justify-center rounded-full bg-lamaSky'>
              <Image src='/view.png' alt='' width={16} height={16} className="pb-1 pt-1"/>
            </button>
          </Link>
          {role === "admin" && (
            // <button className='w-7 h-7 flex text-center justify-center rounded-full bg-lamaPurple'>
            //   <Image src='/delete.png' alt='' width={16} height={16} className="pb-1 pt-1"/>
            // </button>
            <FormModel table="teacher" type="delete" id={teacher.id}/>
          )}
        </div>
      </td>
    </tr>
  );
  return (
    <div className='bg-white p-4 rounded-md flex-1 m-4 mt-0'>
      {/* TOP */}
      <div className='flex items-center justify-between'>
        <h1 className='hidden md:block text-lg font-semibold'>All Teachers</h1>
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
              <FormModel table="teacher" type="create"/>
            )}
          </div>
        </div>
      </div>
      {/* LIST */}
      <Table columns={columns} renderRow={renderRow} data={teachersData} />
      {/* PAGINATION */}
      <CustomPagination />
    </div>
  );
};

export default TeacherListPage;

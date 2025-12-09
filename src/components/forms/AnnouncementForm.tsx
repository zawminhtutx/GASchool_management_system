"use client";

import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import InputField from "../InputField";
import Image from "next/image";

const schema = z.object({
  username: z
    .string()
    .min(3, { message: "Username must be at least 3 characters long!" })
    .max(20, { message: "Username must be at most 20 characters long!" }),
  email: z.string().email({ message: "Invalid email address!" }),
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters long!" }),
  firstName: z.string().min(1, { message: "First name is required!" }),
  lastName: z.string().min(1, { message: "Last name is required!" }),
  phone: z.string().min(12, { message: "Phone number is required!" }),
  address: z.string().min(150, { message: "Address is required!" }),
  bloodType: z.string().min(150, { message: "Blood type is required!" }),
  birthday: z.string().date({ message: "Birthday is required!" }),
  sex: z.enum(["male", "female"], { message: "Sex is required!" }),
  img: z.instanceof(File, { message: "Image is required!" })
});
type Inputs = z.infer<typeof schema>;

const StudentForm = ({
  type,
  data
}: {
  type: "create" | "update";
  data?: any;
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<Inputs>({
    resolver: zodResolver(schema)
  });
  const onSubmit = handleSubmit((data) => {
    console.log(data);
  });

  return (
    <form className='flex flex-col gap-8' onSubmit={onSubmit}>
      <h1 className='text-xl font-semibold'>Create a new student</h1>
      <span className='text-xs text-gray-400 font-medium'>
        Authentication Information
      </span>
      <div className='flex gap-4 flex-wrap justify-between'>
        <InputField
          label='Username'
          register={register}
          name='username'
          error={errors.username}
        />
        <InputField
          label='Email'
          type='email'
          register={register}
          name='email'
          error={errors.email}
        />
        <InputField
          label='Password'
          type='password'
          register={register}
          name='password'
          error={errors.password}
        />
      </div>

      <span className='text-xs text-gray-400 font-medium'>
        Personal Information
      </span>
      <div className='flex gap-4 flex-wrap justify-between'>
        <InputField
          label='First Name'
          register={register}
          name='firstname'
          error={errors.firstName}
        />
        <InputField
          label='Last Name'
          register={register}
          name='lastname'
          error={errors.lastName}
        />
        <InputField
          label='Phone'
          type='phone'
          register={register}
          name='phone'
          error={errors.phone}
        />
        <InputField
          label='Address'
          register={register}
          name='address'
          error={errors.address}
        />
        <InputField
          label='Blood Type'
          type='combo'
          register={register}
          name='
        bloodType'
          error={errors.bloodType}
        />
        <InputField
          label='Birthday'
          type='date'
          register={register}
          name='birthday'
          error={errors.birthday}
        />

        <div className='flex flex-col gap-2 w-full md:w-1/4 justify-center'>
          <label className='text-xs text-gray-300 '>Sex</label>
          <select
            defaultValue={data?.sex}
            {...register("sex")}
            className='ring-[1.5px] ring-gray-300 p-2 rounded-md text-sm w-full'>
            <option value='male'>Male</option>
            <option value='female'>Female</option>
          </select>
          {errors.sex && (
            <p className='text-red-500'>{errors?.sex.message?.toString()}</p>
          )}
        </div>
        <div className='flex flex-col gap-2 w-full md:w-1/4'>
          <label
            className='text-xs text-gray-300 flex items-center gap-2 cursor-pointer'
            htmlFor='img'>
            <Image src='/upload.png' alt='' width={28} height={28} />
            <span>Upload a photo</span>
          </label>
          <input id='img' type='file' {...register("img")} className='hidden' />
          {errors.img && (
            <p className='text-red-500'>{errors?.img.message?.toString()}</p>
          )}
        </div>
      </div>
      <button className='bg-blue-400 text-white p-2 rounded-md'>
        {type === "create" ? "Create" : "Update"}
      </button>
    </form>
  );
};
export default StudentForm;

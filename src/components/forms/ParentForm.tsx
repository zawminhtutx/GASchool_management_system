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
  address: z.string().min(150, { message: "Address is required!" })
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
      </div>
      <button className='bg-blue-400 text-white p-2 rounded-md'>
        {type === "create" ? "Create" : "Update"}
      </button>
    </form>
  );
};
export default StudentForm;

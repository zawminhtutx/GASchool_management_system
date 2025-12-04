"use client"

import Image from 'next/image';
import { useState } from 'react';
import Calendar from 'react-calendar';
// @ts-ignore
import 'react-calendar/dist/Calendar.css';

type ValuePiece = Date | null;

type Value = ValuePiece | [ValuePiece, ValuePiece];
//TEMPORARY
const events =[
    {
        id:1,
        title:"Lorem Ipsum",
        time:"12:00 PM - 02:00 PM",
        description:"Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
    {
        id:2,
        title:"Lorem Ipsum",
        time:"12:00 PM - 02:00 PM",
        description:"Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
    {
        id:3,
        title:"Lorem Ipsum",
        time:"12:00 PM - 02:00 PM",
        description:"Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    }
]
const EventClander = () => {
    const [value, onChange] = useState<Value>(new Date());
  return (
    <div className='bg-white p-4 rounded-md'>
        <Calendar onChange={onChange} value={value} />
        <div className='flex items-center justify-between'>
            <h1 className='text-xl font-semibold my-4'>Events</h1>
            <Image src="/moreDark.png" alt="options" width={20} height={20} />
        </div>
        <div className='flex flex-col gap-4'>
            {
                events.map((event)=>(
                    <div key={event.id} className='p-5 border-2 rounded-md border-gray-100 border-t-4 odd:border-t-lamaSky even:border-t-lamaPurple'>
                        <div className='flex items-center justify-between'>
                            <h1 className='font-semibold text-gray-600'>{event.title}</h1>
                            <span className='text-xs text-gray-300'>{event.time}</span>
                        </div>
                        <p className='mt-2 text-gray-300 text-sm'>{event.description}</p>
                    </div>

                ),)    
            }
        </div> 
    </div>
  )

}

export default EventClander
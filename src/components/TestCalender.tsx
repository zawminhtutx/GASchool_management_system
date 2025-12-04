'use client'

// @ts-ignore
import 'react-big-calendar/lib/css/react-big-calendar.css'
import { Calendar, dayjsLocalizer, View } from 'react-big-calendar'
import dayjs from 'dayjs'
import { useState, useCallback } from 'react'

const localizer = dayjsLocalizer(dayjs)

const events = [
  {
    title: 'Spring Semester Begins',
    start: new Date(2025, 11, 1),
    end: new Date(2025, 11, 1),
  },
  {
    title: 'Orientation for New Students',
    start: new Date(2025, 12, 12, 9, 0),
    end: new Date(2025, 12, 12, 12, 0),
  },
  {
    title: 'Final Exams Week',
    start: new Date(2025, 12, 2),
    end: new Date(2025, 12, 6),
  },
  {
    title: 'Graduation Day 🎓',
    start: new Date(2025, 12, 10, 10, 0),
    end: new Date(2025, 12, 10, 13, 0),
  },
]

export default function Home() {
  const [date, setDate] = useState(new Date())
  const [view, setView] = useState<View>('month')

  const onNavigate = useCallback((newDate: Date) => {
    setDate(newDate)
  }, [])

  const onView = useCallback((newView: View) => {
    setView(newView)
  }, [])

  return (
    <Calendar
      localizer={localizer}
      events={events}
      date={date}
      onNavigate={onNavigate}
      view={view}
      onView={onView}
      views={['month', 'week', 'day', 'agenda']}
      style={{ height: 700, width: 700 }}
    />
  )
}

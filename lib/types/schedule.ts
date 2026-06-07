export interface ScheduleEvent {
  id: string
  date: string
  dayOfWeek: string
  time: string
  isAllDay: boolean
  title: string
  department: string
  completed: boolean
  notes: string
  isHoliday: boolean
}

export interface ScheduleFetchResult {
  events: ScheduleEvent[]
  error?: string
}

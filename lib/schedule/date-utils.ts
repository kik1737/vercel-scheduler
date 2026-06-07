import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  isToday,
  parseISO,
  startOfMonth,
  startOfWeek,
  subMonths,
} from "date-fns"
import { ko } from "date-fns/locale"

export function toDateKey(date: Date): string {
  return format(date, "yyyy-MM-dd")
}

export function parseDateKey(dateKey: string): Date {
  return parseISO(dateKey)
}

export function formatMonthTitle(date: Date): string {
  return format(date, "yyyy년 M월", { locale: ko })
}

export function formatDayTitle(dateKey: string): string {
  const date = parseDateKey(dateKey)
  return format(date, "M월 d일 (EEE)", { locale: ko })
}

export function getCalendarDays(month: Date): Date[] {
  const monthStart = startOfMonth(month)
  const monthEnd = endOfMonth(month)
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 })
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 })

  return eachDayOfInterval({ start: calendarStart, end: calendarEnd })
}

export function getPreviousMonth(month: Date): Date {
  return subMonths(month, 1)
}

export function getNextMonth(month: Date): Date {
  return addMonths(month, 1)
}

export const WEEKDAY_LABELS = ["월", "화", "수", "목", "금", "토", "일"]

export { isSameDay, isSameMonth, isToday }

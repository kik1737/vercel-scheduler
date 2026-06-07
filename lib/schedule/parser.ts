import Papa from "papaparse"

import type { ScheduleEvent } from "@/lib/types/schedule"

function parseKoreanDate(value: string): string | null {
  const match = value.trim().match(/^(\d{4})\.\s*(\d{1,2})\.\s*(\d{1,2})/)
  if (!match) return null

  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])

  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`
}

function parseCompleted(value: string | undefined): boolean {
  if (!value) return false
  const normalized = value.trim().toUpperCase()
  return normalized === "TRUE" || normalized === "완료" || normalized === "Y"
}

function isHolidayEvent(title: string, notes: string, department: string): boolean {
  const text = `${title} ${notes} ${department}`
  return (
    text.includes("휴무") ||
    text.includes("공휴일") ||
    text.includes("법정 공휴일") ||
    department === "-"
  )
}

function createEventId(date: string, time: string, title: string): string {
  return `${date}-${time}-${title}`.replace(/\s+/g, "-")
}

function compareEvents(a: ScheduleEvent, b: ScheduleEvent): number {
  if (a.isAllDay !== b.isAllDay) return a.isAllDay ? -1 : 1

  const timeToMinutes = (time: string) => {
    if (time === "종일") return -1
    const [hours, minutes] = time.split(":").map(Number)
    return hours * 60 + (minutes || 0)
  }

  return timeToMinutes(a.time) - timeToMinutes(b.time)
}

export function parseScheduleCsv(csv: string): ScheduleEvent[] {
  const parsed = Papa.parse<Record<string, string>>(csv, {
    header: true,
    skipEmptyLines: true,
  })

  const events: ScheduleEvent[] = []

  for (const row of parsed.data) {
    const dateValue =
      row["날짜"] ?? row["date"] ?? Object.values(row)[0] ?? ""
    const date = parseKoreanDate(dateValue)
    if (!date) continue

    const dayOfWeek = row["요일"] ?? ""
    const time = (row["시간"] ?? "").trim()
    const title = (row["주요 일정/내용"] ?? row["주요 일정"] ?? "").trim()
    const department = (row["담당 부서"] ?? row["담당부서"] ?? "").trim()
    const notes = (row["비고"] ?? "").trim()
    const completed = parseCompleted(row["진행 상태 (완료 여부)"] ?? row["진행 상태"])

    if (!title) continue

    const isAllDay = time === "종일" || time === "하루종일"

    events.push({
      id: createEventId(date, time || "종일", title),
      date,
      dayOfWeek,
      time: isAllDay ? "종일" : time,
      isAllDay,
      title,
      department,
      completed,
      notes,
      isHoliday: isHolidayEvent(title, notes, department),
    })
  }

  return events.sort((a, b) => {
    if (a.date !== b.date) return a.date.localeCompare(b.date)
    return compareEvents(a, b)
  })
}

export function groupEventsByDate(
  events: ScheduleEvent[]
): Record<string, ScheduleEvent[]> {
  return events.reduce<Record<string, ScheduleEvent[]>>((acc, event) => {
    if (!acc[event.date]) acc[event.date] = []
    acc[event.date].push(event)
    return acc
  }, {})
}

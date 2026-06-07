"use client"

import { useMemo, useState } from "react"
import { parseISO, startOfMonth } from "date-fns"

import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { DayDetailPanel } from "@/components/dashboard/day-detail-panel"
import { MonthCalendar } from "@/components/dashboard/month-calendar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { getUniqueDepartments } from "@/lib/schedule/departments"
import {
  formatDayTitle,
  getNextMonth,
  getPreviousMonth,
  toDateKey,
} from "@/lib/schedule/date-utils"
import { groupEventsByDate } from "@/lib/schedule/parser"
import type { ScheduleEvent } from "@/lib/types/schedule"

interface ScheduleDashboardProps {
  initialEvents: ScheduleEvent[]
  error?: string
}

function filterEvents(
  events: ScheduleEvent[],
  departmentFilter: string,
  searchQuery: string
): ScheduleEvent[] {
  const query = searchQuery.trim().toLowerCase()

  return events.filter((event) => {
    const matchesDepartment =
      departmentFilter === "all" || event.department === departmentFilter

    const matchesSearch =
      !query ||
      [event.title, event.department, event.notes, event.time]
        .join(" ")
        .toLowerCase()
        .includes(query)

    return matchesDepartment && matchesSearch
  })
}

export function ScheduleDashboard({
  initialEvents,
  error,
}: ScheduleDashboardProps) {
  const [month, setMonth] = useState(() =>
    startOfMonth(initialEvents[0] ? parseISO(initialEvents[0].date) : new Date())
  )
  const [selectedDate, setSelectedDate] = useState<string | null>(() => {
    const today = toDateKey(new Date())
    return initialEvents.some((event) => event.date === today)
      ? today
      : (initialEvents[0]?.date ?? null)
  })
  const [departmentFilter, setDepartmentFilter] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false)

  const filteredEvents = useMemo(
    () => filterEvents(initialEvents, departmentFilter, searchQuery),
    [initialEvents, departmentFilter, searchQuery]
  )

  const eventsByDate = useMemo(
    () => groupEventsByDate(filteredEvents),
    [filteredEvents]
  )

  const departments = useMemo(
    () => getUniqueDepartments(initialEvents),
    [initialEvents]
  )

  const todayKey = toDateKey(new Date())
  const todayCount = (eventsByDate[todayKey] ?? []).length
  const selectedEvents = selectedDate ? (eventsByDate[selectedDate] ?? []) : []

  const handleSelectDate = (dateKey: string) => {
    setSelectedDate(dateKey)
    setMonth(startOfMonth(parseISO(dateKey)))
    setMobileSheetOpen(true)
  }

  const handleToday = () => {
    const today = toDateKey(new Date())
    setMonth(startOfMonth(new Date()))
    setSelectedDate(today)
    setMobileSheetOpen(true)
  }

  if (error) {
    return (
      <div className="mx-auto flex min-h-svh max-w-lg items-center p-6">
        <Card className="w-full">
          <CardHeader>
            <CardTitle>일정을 불러올 수 없습니다</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">{error}</p>
            <Button onClick={() => window.location.reload()}>다시 시도</Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="mx-auto min-h-svh max-w-7xl p-4 sm:p-6 lg:p-8">
      <div className="space-y-6">
        <DashboardHeader
          month={month}
          todayCount={todayCount}
          departments={departments}
          departmentFilter={departmentFilter}
          searchQuery={searchQuery}
          onDepartmentChange={setDepartmentFilter}
          onSearchChange={setSearchQuery}
          onPreviousMonth={() => setMonth((current) => getPreviousMonth(current))}
          onNextMonth={() => setMonth((current) => getNextMonth(current))}
          onToday={handleToday}
        />

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <MonthCalendar
            month={month}
            selectedDate={selectedDate}
            eventsByDate={eventsByDate}
            onSelectDate={handleSelectDate}
          />

          <div className="hidden lg:block">
            <DayDetailPanel dateKey={selectedDate} events={selectedEvents} />
          </div>
        </div>
      </div>

      <Sheet open={mobileSheetOpen} onOpenChange={setMobileSheetOpen}>
        <SheetContent side="bottom" className="h-[75vh] px-0">
          <SheetHeader className="px-4">
            <SheetTitle>
              {selectedDate ? formatDayTitle(selectedDate) : "일정 상세"}
            </SheetTitle>
          </SheetHeader>
          <div className="px-4 pb-4">
            <DayDetailPanel
              dateKey={selectedDate}
              events={selectedEvents}
              className="border-0 bg-transparent"
            />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}

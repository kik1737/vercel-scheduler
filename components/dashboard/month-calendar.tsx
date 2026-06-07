"use client"

import { getDepartmentColor } from "@/lib/schedule/departments"
import {
  getCalendarDays,
  isSameMonth,
  isToday,
  toDateKey,
  WEEKDAY_LABELS,
} from "@/lib/schedule/date-utils"
import type { ScheduleEvent } from "@/lib/types/schedule"
import { cn } from "@/lib/utils"

interface MonthCalendarProps {
  month: Date
  selectedDate: string | null
  eventsByDate: Record<string, ScheduleEvent[]>
  onSelectDate: (dateKey: string) => void
}

const MAX_DOTS = 3

export function MonthCalendar({
  month,
  selectedDate,
  eventsByDate,
  onSelectDate,
}: MonthCalendarProps) {
  const days = getCalendarDays(month)

  return (
    <div className="rounded-xl border bg-card">
      <div className="grid grid-cols-7 border-b">
        {WEEKDAY_LABELS.map((label, index) => (
          <div
            key={label}
            className={cn(
              "px-2 py-3 text-center text-xs font-medium text-muted-foreground",
              index >= 5 && "text-destructive/80"
            )}
          >
            {label}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7">
        {days.map((day) => {
          const dateKey = toDateKey(day)
          const dayEvents = eventsByDate[dateKey] ?? []
          const isCurrentMonth = isSameMonth(day, month)
          const isSelected = selectedDate === dateKey
          const today = isToday(day)
          const hasHoliday = dayEvents.some((event) => event.isHoliday)
          const visibleDepartments = [
            ...new Set(dayEvents.map((event) => event.department).filter(Boolean)),
          ].slice(0, MAX_DOTS)
          const extraCount = Math.max(dayEvents.length - MAX_DOTS, 0)

          return (
            <button
              key={dateKey}
              type="button"
              onClick={() => onSelectDate(dateKey)}
              className={cn(
                "group relative flex min-h-24 flex-col border-r border-b p-2 text-left transition-colors hover:bg-accent/40",
                !isCurrentMonth && "bg-muted/20 text-muted-foreground",
                isSelected && "bg-accent",
                today && "ring-2 ring-inset ring-primary",
                hasHoliday && isCurrentMonth && "bg-muted/50"
              )}
            >
              <div className="flex items-center justify-between gap-1">
                <span
                  className={cn(
                    "inline-flex size-7 items-center justify-center rounded-full text-sm font-medium",
                    today && "bg-primary text-primary-foreground"
                  )}
                >
                  {day.getDate()}
                </span>
                {dayEvents.length > 0 && (
                  <span className="text-[10px] font-medium text-muted-foreground">
                    {dayEvents.length}
                  </span>
                )}
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-1 pt-2">
                {visibleDepartments.map((department) => (
                  <span
                    key={`${dateKey}-${department}`}
                    className={cn(
                      "size-2 rounded-full",
                      getDepartmentColor(department)
                    )}
                    title={department}
                  />
                ))}
                {extraCount > 0 && (
                  <span className="text-[10px] text-muted-foreground">
                    +{extraCount}
                  </span>
                )}
              </div>

              {dayEvents.length > 0 && (
                <div className="mt-1 hidden space-y-0.5 sm:block">
                  {dayEvents.slice(0, 2).map((event) => (
                    <p
                      key={event.id}
                      className="truncate text-[11px] text-muted-foreground group-hover:text-foreground"
                    >
                      {event.isAllDay ? "종일" : event.time} {event.title}
                    </p>
                  ))}
                </div>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

import { CalendarOff } from "lucide-react"

import { EventCard } from "@/components/dashboard/event-card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { formatDayTitle } from "@/lib/schedule/date-utils"
import type { ScheduleEvent } from "@/lib/types/schedule"

interface DayDetailPanelProps {
  dateKey: string | null
  events: ScheduleEvent[]
  className?: string
}

export function DayDetailPanel({
  dateKey,
  events,
  className,
}: DayDetailPanelProps) {
  if (!dateKey) {
    return (
      <div
        className={`flex h-full min-h-80 flex-col items-center justify-center gap-3 rounded-xl border border-dashed p-8 text-center ${className ?? ""}`}
      >
        <CalendarOff className="size-10 text-muted-foreground/60" />
        <div className="space-y-1">
          <p className="text-sm font-medium">날짜를 선택하세요</p>
          <p className="text-xs text-muted-foreground">
            캘린더에서 날짜를 클릭하면 해당 일의 일정이 표시됩니다.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className={`flex h-full min-h-80 flex-col rounded-xl border bg-card ${className ?? ""}`}>
      <div className="border-b px-4 py-4">
        <h2 className="text-base font-semibold">{formatDayTitle(dateKey)}</h2>
        <p className="text-xs text-muted-foreground">
          {events.length > 0 ? `${events.length}건의 일정` : "등록된 일정이 없습니다"}
        </p>
      </div>

      <ScrollArea className="flex-1 p-4">
        {events.length > 0 ? (
          <div className="space-y-3">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="flex h-48 flex-col items-center justify-center gap-2 text-center">
            <CalendarOff className="size-8 text-muted-foreground/60" />
            <p className="text-sm text-muted-foreground">이 날은 일정이 없습니다.</p>
          </div>
        )}
      </ScrollArea>
    </div>
  )
}

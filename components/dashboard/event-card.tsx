import { CheckCircle2, Clock } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { getDepartmentColor } from "@/lib/schedule/departments"
import type { ScheduleEvent } from "@/lib/types/schedule"
import { cn } from "@/lib/utils"

interface EventCardProps {
  event: ScheduleEvent
}

export function EventCard({ event }: EventCardProps) {
  const departmentColor = getDepartmentColor(event.department)

  return (
    <Card
      className={cn(
        "gap-0 py-0",
        event.isHoliday && "border-dashed bg-muted/40",
        event.completed && !event.isHoliday && "opacity-80"
      )}
    >
      <CardContent className="flex gap-3 p-4">
        <div className="flex min-w-14 flex-col items-center gap-1 pt-0.5">
          {event.isAllDay ? (
            <Badge variant="secondary" className="text-xs">
              종일
            </Badge>
          ) : (
            <div className="flex items-center gap-1 text-sm font-medium tabular-nums">
              <Clock className="size-3.5 text-muted-foreground" />
              {event.time}
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-start gap-2">
            <h3
              className={cn(
                "text-sm leading-snug font-medium",
                event.completed && "line-through decoration-muted-foreground"
              )}
            >
              {event.title}
            </h3>
            {event.completed && (
              <CheckCircle2 className="size-4 shrink-0 text-emerald-500" />
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {event.department && event.department !== "-" && (
              <Badge variant="outline" className="gap-1.5 pr-2">
                <span
                  className={cn("size-2 rounded-full", departmentColor)}
                  aria-hidden
                />
                {event.department}
              </Badge>
            )}
            {event.isHoliday && (
              <Badge variant="secondary">휴무</Badge>
            )}
          </div>

          {event.notes && (
            <p className="text-xs leading-relaxed text-muted-foreground">
              {event.notes}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

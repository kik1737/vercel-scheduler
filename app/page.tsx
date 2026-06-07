import { ScheduleDashboard } from "@/components/dashboard/schedule-dashboard"
import { fetchScheduleEvents } from "@/lib/schedule/fetch"

export default async function Page() {
  const { events, error } = await fetchScheduleEvents()

  return <ScheduleDashboard initialEvents={events} error={error} />
}

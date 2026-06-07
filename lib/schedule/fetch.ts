import { parseScheduleCsv } from "@/lib/schedule/parser"
import type { ScheduleFetchResult } from "@/lib/types/schedule"

const DEFAULT_CSV_URL =
  "https://docs.google.com/spreadsheets/d/1STc5Kzl3CJEFw-GbC78Sial3zCDKWJGbw3yVyOyF_O4/export?format=csv&gid=0"

export async function fetchScheduleEvents(): Promise<ScheduleFetchResult> {
  const csvUrl = process.env.SCHEDULE_CSV_URL ?? DEFAULT_CSV_URL

  try {
    const response = await fetch(csvUrl, {
      next: { revalidate: 300 },
    })

    if (!response.ok) {
      return {
        events: [],
        error: `일정 데이터를 불러오지 못했습니다. (${response.status})`,
      }
    }

    const csv = await response.text()
    const events = parseScheduleCsv(csv)

    return { events }
  } catch {
    return {
      events: [],
      error: "일정 데이터를 불러오는 중 오류가 발생했습니다.",
    }
  }
}

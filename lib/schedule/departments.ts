const DEPARTMENT_COLORS: Record<string, string> = {
  "경영 기획팀": "bg-blue-500",
  "영업 1팀": "bg-emerald-500",
  "IT 기술팀": "bg-violet-500",
  "구매/법무팀": "bg-amber-500",
  "디자인/개발팀": "bg-pink-500",
  "마케팅팀": "bg-orange-500",
  "인사 총무팀": "bg-cyan-500",
  "재무 회계팀": "bg-teal-500",
  "개발팀": "bg-indigo-500",
  "영업/마케팅팀": "bg-lime-600",
  "생산/물류팀": "bg-rose-500",
  "생산/재고팀": "bg-fuchsia-500",
  "해외 사업팀": "bg-sky-500",
  "전 부서": "bg-slate-500",
  나: "bg-yellow-500",
  "-": "bg-muted-foreground",
}

const FALLBACK_COLORS = [
  "bg-blue-500",
  "bg-emerald-500",
  "bg-violet-500",
  "bg-amber-500",
  "bg-pink-500",
  "bg-orange-500",
  "bg-cyan-500",
]

export function getDepartmentColor(department: string): string {
  if (DEPARTMENT_COLORS[department]) {
    return DEPARTMENT_COLORS[department]
  }

  let hash = 0
  for (let i = 0; i < department.length; i++) {
    hash = department.charCodeAt(i) + ((hash << 5) - hash)
  }

  return FALLBACK_COLORS[Math.abs(hash) % FALLBACK_COLORS.length]
}

export function getUniqueDepartments(events: { department: string }[]): string[] {
  return [...new Set(events.map((e) => e.department).filter(Boolean))].sort(
    (a, b) => a.localeCompare(b, "ko")
  )
}

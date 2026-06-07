"use client"

import { ChevronLeft, ChevronRight, Search } from "lucide-react"

import { DepartmentFilter } from "@/components/dashboard/department-filter"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { formatMonthTitle } from "@/lib/schedule/date-utils"

interface DashboardHeaderProps {
  month: Date
  todayCount: number
  departments: string[]
  departmentFilter: string
  searchQuery: string
  onDepartmentChange: (value: string) => void
  onSearchChange: (value: string) => void
  onPreviousMonth: () => void
  onNextMonth: () => void
  onToday: () => void
}

export function DashboardHeader({
  month,
  todayCount,
  departments,
  departmentFilter,
  searchQuery,
  onDepartmentChange,
  onSearchChange,
  onPreviousMonth,
  onNextMonth,
  onToday,
}: DashboardHeaderProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-semibold tracking-tight">
              골든래빗 일정
            </h1>
            {todayCount > 0 && (
              <Badge variant="secondary">오늘 {todayCount}건</Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground">
            Google Sheets와 연동된 12월 일정 대시보드
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={onToday}>
            오늘
          </Button>
          <div className="flex items-center rounded-lg border">
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={onPreviousMonth}
              aria-label="이전 달"
            >
              <ChevronLeft />
            </Button>
            <span className="min-w-28 px-2 text-center text-sm font-medium">
              {formatMonthTitle(month)}
            </span>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={onNextMonth}
              aria-label="다음 달"
            >
              <ChevronRight />
            </Button>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="일정, 부서, 비고 검색"
            className="pl-9"
          />
        </div>
        <DepartmentFilter
          departments={departments}
          value={departmentFilter}
          onChange={onDepartmentChange}
        />
      </div>
    </div>
  )
}

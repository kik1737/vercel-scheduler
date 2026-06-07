"use client"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface DepartmentFilterProps {
  departments: string[]
  value: string
  onChange: (value: string) => void
}

export function DepartmentFilter({
  departments,
  value,
  onChange,
}: DepartmentFilterProps) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-full sm:w-44">
        <SelectValue placeholder="부서 필터" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">전체 부서</SelectItem>
        {departments.map((department) => (
          <SelectItem key={department} value={department}>
            {department}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

'use client'

interface CountryData {
  countryName: string
  personCount: number
}

interface DataTableProps {
  data: CountryData[]
}

export default function DataTable({ data }: DataTableProps) {
  const total = data.reduce((sum, item) => sum + item.personCount, 0)

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="text-left py-3 px-4 font-medium text-muted-foreground">순위</th>
            <th className="text-left py-3 px-4 font-medium text-muted-foreground">국적(지역)</th>
            <th className="text-right py-3 px-4 font-medium text-muted-foreground">체류외국인 수</th>
            <th className="text-right py-3 px-4 font-medium text-muted-foreground">비율</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {data.map((item, index) => {
            const percentage = total > 0 ? ((item.personCount / total) * 100).toFixed(1) : 0
            
            return (
              <tr key={index} className="hover:bg-muted/50 transition-colors">
                <td className="py-3 px-4 font-medium text-foreground">{index + 1}</td>
                <td className="py-3 px-4 text-foreground">{item.countryName}</td>
                <td className="py-3 px-4 text-right font-mono text-foreground">
                  {item.personCount.toLocaleString()}
                </td>
                <td className="py-3 px-4 text-right text-muted-foreground">{percentage}%</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

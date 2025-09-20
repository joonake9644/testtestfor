'use client'

import { useEffect, useRef } from 'react'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  ChartOptions
} from 'chart.js'
import { Doughnut } from 'react-chartjs-2'

ChartJS.register(ArcElement, Tooltip, Legend)

interface CountryData {
  countryName: string
  personCount: number
}

interface ChartProps {
  data: CountryData[]
}

export default function Chart({ data }: ChartProps) {
  const total = data.reduce((sum, item) => sum + item.personCount, 0)
  
  // 상위 10개 국가만 표시
  const topData = data.slice(0, 10)
  const others = data.slice(10)
  const othersTotal = others.reduce((sum, item) => sum + item.personCount, 0)
  
  const labels = topData.map(item => item.countryName)
  if (othersTotal > 0) {
    labels.push('기타')
  }
  
  const values = topData.map(item => item.personCount)
  if (othersTotal > 0) {
    values.push(othersTotal)
  }
  
  const colors = [
    '#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6',
    '#06B6D4', '#84CC16', '#F97316', '#EC4899', '#6366F1',
    '#94A3B8'
  ]
  
  const chartData = {
    labels: labels,
    datasets: [
      {
        data: values,
        backgroundColor: colors.slice(0, labels.length),
        borderWidth: 2,
        borderColor: '#ffffff'
      }
    ]
  }
  
  const options: ChartOptions<'doughnut'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          usePointStyle: true,
          font: {
            size: 12
          }
        }
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const value = context.parsed
            const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0
            return `${context.label}: ${value.toLocaleString()}명 (${percentage}%)`
          }
        }
      }
    },
    cutout: '50%'
  }

  return <Doughnut data={chartData} options={options} />
}

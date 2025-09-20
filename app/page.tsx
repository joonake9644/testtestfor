'use client'

import { useState, useEffect } from 'react'
import { Search, AlertCircle } from 'lucide-react'
import Chart from '@/components/Chart'
import DataTable from '@/components/DataTable'
import LoadingSpinner from '@/components/LoadingSpinner'
import ErrorMessage from '@/components/ErrorMessage'

interface CountryData {
  countryName: string
  personCount: number
}

export default function HomePage() {
  const [year, setYear] = useState('2024')
  const [month, setMonth] = useState('9')
  const [data, setData] = useState<CountryData[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchData = async (selectedYear: string, selectedMonth: string) => {
    setLoading(true)
    setError(null)
    
    try {
      // HTTP로 직접 API 호출 (HTTPS 대신 HTTP 사용)
      const apiUrl = `http://apis.data.go.kr/1270000/person_countryApi/getpersoncountry?serviceKey=56eac8a8a05ddf716ad044070d9431271539357f1f5bb45c814bf153e3dc9424&pageNo=1&numOfRows=100&year=${selectedYear}&month=${selectedMonth}`
      
      const response = await fetch(apiUrl)
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const xmlText = await response.text()
      
      // XML 파싱
      const parser = new DOMParser()
      const xmlDoc = parser.parseFromString(xmlText, 'text/xml')
      
      const resultCode = xmlDoc.querySelector('resultCode')?.textContent
      const resultMsg = xmlDoc.querySelector('resultMsg')?.textContent
      
      if (resultCode !== '0') {
        throw new Error(`${resultMsg} (코드: ${resultCode})`)
      }
      
      const items = xmlDoc.querySelectorAll('item')
      const processedData: CountryData[] = Array.from(items).map(item => ({
        countryName: item.querySelector('countryName')?.textContent || '알 수 없음',
        personCount: parseInt(item.querySelector('personCount')?.textContent || '0')
      })).sort((a, b) => b.personCount - a.personCount)
      
      setData(processedData)
    } catch (err) {
      console.error('API 호출 오류:', err)
      setError(err instanceof Error ? err.message : '데이터를 불러오는 중 오류가 발생했습니다.')
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = () => {
    fetchData(year, month)
  }

  const handleRetry = () => {
    fetchData(year, month)
  }

  useEffect(() => {
    fetchData(year, month)
  }, [])

  const totalCount = data.reduce((sum, item) => sum + item.personCount, 0)

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary mb-4">
            체류외국인 국적별 현황 조회
          </h1>
          <p className="text-muted-foreground text-lg">
            한국의 체류외국인 현황을 국적(지역)별로 조회할 수 있는 서비스입니다.
          </p>
        </header>

        {/* Controls */}
        <div className="bg-card border rounded-lg p-6 mb-8 shadow-sm">
          <div className="flex flex-col sm:flex-row gap-4 items-end">
            <div className="flex-1">
              <label htmlFor="yearSelect" className="block text-sm font-medium text-foreground mb-2">
                연도
              </label>
              <select
                id="yearSelect"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
              >
                <option value="2024">2024</option>
                <option value="2023">2023</option>
                <option value="2022">2022</option>
              </select>
            </div>
            <div className="flex-1">
              <label htmlFor="monthSelect" className="block text-sm font-medium text-foreground mb-2">
                월
              </label>
              <select
                id="monthSelect"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
              >
                <option value="1">1월</option>
                <option value="2">2월</option>
                <option value="3">3월</option>
                <option value="4">4월</option>
                <option value="5">5월</option>
                <option value="6">6월</option>
                <option value="7">7월</option>
                <option value="8">8월</option>
                <option value="9">9월</option>
                <option value="10">10월</option>
                <option value="11">11월</option>
                <option value="12">12월</option>
              </select>
            </div>
            <button
              onClick={handleSearch}
              disabled={loading}
              className="bg-primary text-primary-foreground px-6 py-2 rounded-md hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-colors flex items-center gap-2 disabled:opacity-50"
            >
              <Search className="w-4 h-4" />
              조회
            </button>
          </div>
        </div>

        {/* Loading */}
        {loading && <LoadingSpinner />}

        {/* Error */}
        {error && <ErrorMessage message={error} onRetry={handleRetry} />}

        {/* Results */}
        {!loading && !error && data.length > 0 && (
          <>
            {/* Summary */}
            <div className="bg-card border rounded-lg p-6 mb-8 shadow-sm">
              <h2 className="text-2xl font-semibold text-foreground mb-4">조회 결과</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="text-sm text-muted-foreground mb-1">총 체류외국인 수</div>
                  <div className="text-2xl font-bold text-foreground">
                    {totalCount.toLocaleString()}
                  </div>
                </div>
                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="text-sm text-muted-foreground mb-1">조회 기간</div>
                  <div className="text-2xl font-bold text-foreground">
                    {year}년 {month}월
                  </div>
                </div>
              </div>
            </div>

            {/* Chart */}
            <div className="bg-card border rounded-lg p-6 mb-8 shadow-sm">
              <h3 className="text-xl font-semibold text-foreground mb-4">국적별 분포</h3>
              <div className="h-96">
                <Chart data={data} />
              </div>
            </div>

            {/* Table */}
            <div className="bg-card border rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-foreground mb-4">국적별 상세 현황</h3>
              <DataTable data={data} />
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <footer className="mt-16 py-8 border-t bg-muted/30">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>
            데이터 출처:{' '}
            <a
              href="https://apis.data.go.kr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              공공데이터포털
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}

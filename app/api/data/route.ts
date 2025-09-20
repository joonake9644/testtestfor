import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = 'https://apis.data.go.kr/1270000/person_countryApi/getpersoncountry'
const API_KEY = '56eac8a8a05ddf716ad044070d9431271539357f1f5bb45c814bf153e3dc9424'

interface CountryData {
  countryName: string
  personCount: number
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const year = searchParams.get('year') || '2025'
    const month = searchParams.get('month') || '9'

    const url = `${API_BASE_URL}?serviceKey=${API_KEY}&pageNo=1&numOfRows=100&year=${year}&month=${month}`
    
    const response = await fetch(url)
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const data = await response.json()
    
    if (data.response && data.response.header && data.response.header.resultCode === '00') {
      const items = data.response.body.items.item || []
      
      // 데이터 처리 및 정렬
      const processedData: CountryData[] = items
        .map((item: any) => ({
          countryName: item.countryName || '알 수 없음',
          personCount: parseInt(item.personCount) || 0
        }))
        .sort((a: CountryData, b: CountryData) => b.personCount - a.personCount)
      
      return NextResponse.json({
        success: true,
        data: processedData
      })
    } else {
      throw new Error(data.response?.header?.resultMsg || '데이터를 불러올 수 없습니다.')
    }
  } catch (error) {
    console.error('API 호출 오류:', error)
    
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : '데이터를 불러오는 중 오류가 발생했습니다.'
      },
      { status: 500 }
    )
  }
}

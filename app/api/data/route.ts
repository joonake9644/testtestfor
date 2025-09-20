import { NextRequest, NextResponse } from 'next/server'
import xml2js from 'xml2js'

const API_BASE_URL = 'https://apis.data.go.kr/1270000/person_countryApi/getpersoncountry'
const API_KEY = '56eac8a8a05ddf716ad044070d9431271539357f1f5bb45c814bf153e3dc9424'

interface CountryData {
  countryName: string
  personCount: number
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const year = searchParams.get('year') || '2024'
    const month = searchParams.get('month') || '9'

    const url = `${API_BASE_URL}?serviceKey=${API_KEY}&pageNo=1&numOfRows=100&year=${year}&month=${month}`
    
    const response = await fetch(url)
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const xmlText = await response.text()
    
    // XML을 JSON으로 파싱
    const parser = new xml2js.Parser({ explicitArray: false })
    const data = await parser.parseStringPromise(xmlText)
    
    if (data.response && data.response.header) {
      const resultCode = data.response.header.resultCode
      const resultMsg = data.response.header.resultMsg
      
      if (resultCode === '0') {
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
        // API에서 에러 코드 반환 시
        throw new Error(`${resultMsg} (코드: ${resultCode})`)
      }
    } else {
      throw new Error('API 응답 형식이 올바르지 않습니다.')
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

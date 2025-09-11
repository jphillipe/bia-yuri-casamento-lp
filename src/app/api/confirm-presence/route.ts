// src/app/api/confirm-presence/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { GoogleSpreadsheet } from 'google-spreadsheet'
import { JWT } from 'google-auth-library'

export async function POST(request: NextRequest) {
  try {
    const { guestName, confirmedCompanions } = await request.json()

    if (!guestName) {
      return NextResponse.json(
        { error: 'Nome do convidado principal é obrigatório' },
        { status: 400 },
      )
    }

    const serviceAccountAuth = new JWT({
      email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    })

    const doc = new GoogleSpreadsheet(
      process.env.GOOGLE_SHEET_ID!,
      serviceAccountAuth,
    )
    await doc.loadInfo()
    const sheet = doc.sheetsByTitle.Confirmados

    const confirmedList = [
      {
        NomeConfirmado: guestName,
        ConvidadoPrincipal: guestName,
        DataConfirmacao: new Date().toLocaleString('pt-BR', {
          timeZone: 'America/Sao_Paulo',
        }),
      },
    ]

    if (confirmedCompanions && confirmedCompanions.length > 0) {
      confirmedCompanions.forEach((companion: string) => {
        confirmedList.push({
          NomeConfirmado: companion,
          ConvidadoPrincipal: guestName,
          DataConfirmacao: new Date().toLocaleString('pt-BR', {
            timeZone: 'America/Sao_Paulo',
          }),
        })
      })
    }

    await sheet.addRows(confirmedList)

    return NextResponse.json({ message: 'Presença confirmada com sucesso!' })
  } catch (error) {
    console.error(error)
    return NextResponse.json(
      { error: 'Ocorreu um erro ao confirmar a presença.' },
      { status: 500 },
    )
  }
}

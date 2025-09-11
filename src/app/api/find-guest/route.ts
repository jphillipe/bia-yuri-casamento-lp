import { NextRequest, NextResponse } from 'next/server'
import { GoogleSpreadsheet } from 'google-spreadsheet'
import { JWT } from 'google-auth-library'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const guestName = searchParams.get('name')

  if (!guestName) {
    return NextResponse.json(
      { error: 'Nome do convidado é obrigatório' },
      { status: 400 },
    )
  }

  try {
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

    const confirmationSheet = doc.sheetsByTitle.Confirmados
    const confirmedRows = await confirmationSheet.getRows()
    const alreadyConfirmed = confirmedRows.some(
      (row) =>
        row.get('NomeConfirmado').trim().toLowerCase() ===
        guestName.trim().toLowerCase(),
    )

    if (alreadyConfirmed) {
      return NextResponse.json(
        { error: 'Sua presença já foi confirmada. Obrigado!' },
        { status: 409 }, // 409 Conflict é um bom status para este caso
      )
    }
    // --- FIM DA NOVA LÓGICA ---

    // 2. Se não confirmou, busca na lista de convidados
    const guestSheet = doc.sheetsByTitle.Convidados
    const guestRows = await guestSheet.getRows()

    const guestRow = guestRows.find(
      (row) =>
        row.get('NomeCompleto').trim().toLowerCase() ===
        guestName.trim().toLowerCase(),
    )

    if (guestRow) {
      const companions =
        guestRow
          .get('Acompanhantes')
          ?.split(',')
          .map((name: string) => name.trim())
          .filter(Boolean) || []
      return NextResponse.json({
        name: guestRow.get('NomeCompleto'),
        companions,
      })
    } else {
      return NextResponse.json(
        {
          error:
            'Convidado não encontrado. Por favor, verifique se o nome está exatamente como no convite.',
        },
        { status: 404 },
      )
    }
  } catch (error) {
    console.error(error)
    return NextResponse.json(
      { error: 'Ocorreu um erro ao buscar o convidado.' },
      { status: 500 },
    )
  }
}

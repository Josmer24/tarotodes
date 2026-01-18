import { NextResponse } from 'next/server'

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)
  const email = body?.email?.trim()

  if (!email || typeof email !== 'string') {
    return NextResponse.json({ error: 'Correo requerido.' }, { status: 400 })
  }

  if (!isValidEmail(email)) {
    return NextResponse.json({ error: 'Correo inválido.' }, { status: 400 })
  }

  // TODO (Sprint 2): Guardar en DB o enviar a un proveedor (Brevo/Mailchimp)
  console.log('New subscriber:', email)

  return NextResponse.json({ ok: true })
}
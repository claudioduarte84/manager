import clientPromise from '../../../lib/mongodb'

const RECOVERY_EMAIL = 'claudio.duarte84@gmail.com'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()
  try {
    const { username } = req.body
    if (!username) return res.status(400).json({ error: 'Informe o usuário.' })

    const client = await clientPromise
    const doc = await client.db('teampulse').collection('appdata').findOne({ _id: 'main' })
    const users = doc?.users || [{ id: 'admin', username: 'admin', password: 'admin' }]
    const user = users.find(u => u.username === username)
    if (!user) return res.status(404).json({ error: 'Usuário não encontrado.' })

    const RESEND_KEY = process.env.RESEND_API_KEY
    if (!RESEND_KEY) return res.status(503).json({ error: 'Serviço de e-mail não configurado.' })

    const emailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${RESEND_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: 'TeamPulse <onboarding@resend.dev>',
        to: [RECOVERY_EMAIL],
        subject: 'TeamPulse — Recuperação de Senha',
        html: `
          <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:32px;">
            <h2 style="color:#00d4ff;">TeamPulse CRM</h2>
            <p>Foi solicitada a recuperação de senha para o usuário <strong>${username}</strong>.</p>
            <div style="background:#f0f4f8;border-radius:8px;padding:16px;margin:20px 0;">
              <p style="margin:0;font-size:13px;color:#666;">Usuário: <strong>${username}</strong></p>
              <p style="margin:8px 0 0;font-size:13px;color:#666;">Senha: <strong>${user.password}</strong></p>
            </div>
            <p style="font-size:12px;color:#999;">Se não foi você, ignore este e-mail.</p>
          </div>`
      })
    })

    if (!emailRes.ok) {
      const err = await emailRes.json()
      console.error('[recovery] Resend error:', err)
      return res.status(502).json({ error: 'Falha ao enviar e-mail.' })
    }

    res.status(200).json({ ok: true })
  } catch (e) {
    console.error('[/api/auth/recovery]', e.message)
    res.status(500).json({ error: 'Erro interno.' })
  }
}

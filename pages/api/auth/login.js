import clientPromise from '../../../lib/mongodb'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()
  try {
    const { username, password } = req.body
    if (!username || !password) return res.status(400).json({ error: 'Informe usuário e senha.' })
    const client = await clientPromise
    const doc = await client.db('teampulse').collection('appdata').findOne({ _id: 'main' })
    const users = doc?.users || [{ id: 'admin', username: 'admin', password: 'admin' }]
    const user = users.find(u => u.username === username && u.password === password)
    if (!user) return res.status(401).json({ error: 'Usuário ou senha inválidos.' })
    const { password: _, ...safeUser } = user
    res.status(200).json({ ok: true, user: safeUser })
  } catch (e) {
    console.error('[/api/auth/login]', e.message)
    res.status(500).json({ error: 'Erro interno.' })
  }
}

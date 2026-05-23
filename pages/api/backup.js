/**
 * pages/api/backup.js
 * GET → faz download do JSON completo como arquivo
 */

import clientPromise from '../../lib/mongodb'

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).end()

  try {
    const client = await clientPromise
    const doc = await client.db('teampulse').collection('appdata').findOne({ _id: 'main' })
    const { _id, _updatedAt, ...data } = doc || { colaboradores: [], times: [], pdis: [] }

    const date = new Date().toISOString().slice(0, 10)
    res.setHeader('Content-Type', 'application/json; charset=utf-8')
    res.setHeader('Content-Disposition', `attachment; filename="teampulse-backup-${date}.json"`)
    res.setHeader('Cache-Control', 'no-store')
    return res.status(200).json(data)

  } catch (err) {
    console.error('[/api/backup]', err.message)
    res.status(500).json({ error: 'Erro ao gerar backup.' })
  }
}

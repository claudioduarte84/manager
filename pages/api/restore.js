/**
 * pages/api/restore.js
 * POST → valida e restaura dados a partir de JSON importado.
 *        Salva backup automático na collection "backups" antes de sobrescrever.
 */

import clientPromise from '../../lib/mongodb'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()

  try {
    const data = req.body

    // Validação mínima do arquivo
    if (
      !data ||
      !Array.isArray(data.colaboradores) ||
      !Array.isArray(data.times)
    ) {
      return res.status(400).json({ error: 'Arquivo inválido ou corrompido.' })
    }

    const client = await clientPromise
    const db     = client.db('teampulse')
    const appCol = db.collection('appdata')
    const bkpCol = db.collection('backups')

    // Salva snapshot atual como backup antes de sobrescrever
    const current = await appCol.findOne({ _id: 'main' })
    if (current) {
      const { _id, ...snap } = current
      await bkpCol.insertOne({ ...snap, _backedUpAt: new Date() })
    }

    // Sobrescreve com os dados importados
    await appCol.replaceOne(
      { _id: 'main' },
      {
        _id:           'main',
        colaboradores: data.colaboradores,
        times:         data.times,
        pdis:          data.pdis || [],
        _updatedAt:    new Date(),
      },
      { upsert: true }
    )

    return res.status(200).json({ ok: true })

  } catch (err) {
    console.error('[/api/restore]', err.message)
    res.status(500).json({ error: 'Erro ao restaurar dados.' })
  }
}

export const config = {
  api: { bodyParser: { sizeLimit: '10mb' } },
}

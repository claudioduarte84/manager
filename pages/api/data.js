import clientPromise from '../../lib/mongodb'

const DB = 'teampulse', COLL = 'appdata', ID = 'main'

async function col() {
  const client = await clientPromise
  return client.db(DB).collection(COLL)
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') return res.status(200).end()

  try {
    const c = await col()

    if (req.method === 'GET') {
      const doc = await c.findOne({ _id: ID })
      if (!doc) return res.json({ colaboradores:[], times:[], pdis:[], users:[{id:'admin',username:'admin',password:'admin'}], reunioes:[], cards:[] })
      const { _id, _updatedAt, ...data } = doc
      if (!data.users)    data.users    = [{ id:'admin', username:'admin', password:'admin' }]
      if (!data.reunioes) data.reunioes = []
      if (!data.cards)    data.cards    = []
      return res.status(200).json(data)
    }

    if (req.method === 'POST') {
      const b = req.body
      if (!b || typeof b !== 'object') return res.status(400).json({ error: 'Payload inválido.' })
      const payload = {
        _id,
        colaboradores: Array.isArray(b.colaboradores) ? b.colaboradores : [],
        times:         Array.isArray(b.times)         ? b.times         : [],
        pdis:          Array.isArray(b.pdis)          ? b.pdis          : [],
        users:         Array.isArray(b.users)         ? b.users         : [{ id:'admin', username:'admin', password:'admin' }],
        reunioes:      Array.isArray(b.reunioes)      ? b.reunioes      : [],
        cards:         Array.isArray(b.cards)         ? b.cards         : [],
        _updatedAt:    new Date(),
      }
      await c.replaceOne({ _id: ID }, payload, { upsert: true })
      return res.status(200).json({ ok: true, ts: payload._updatedAt.toISOString() })
    }

    res.status(405).json({ error: 'Método não permitido.' })
  } catch (err) {
    console.error('[/api/data]', err.message)
    res.status(500).json({ error: 'Erro interno. Verifique MONGODB_URI.' })
  }
}

export const config = { api: { bodyParser: { sizeLimit: '10mb' } } }

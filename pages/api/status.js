/**
 * pages/api/status.js
 * Healthcheck — verifica conexão com MongoDB
 */

import clientPromise from '../../lib/mongodb'

export default async function handler(req, res) {
  try {
    const client = await clientPromise
    await client.db('teampulse').command({ ping: 1 })
    res.status(200).json({
      status:  'ok',
      db:      'connected',
      version: '3.0.0',
      ts:      new Date().toISOString(),
    })
  } catch (err) {
    res.status(503).json({
      status: 'error',
      db:     'disconnected',
      error:  err.message,
    })
  }
}

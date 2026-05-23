/**
 * lib/mongodb.js
 * Helper de conexão com MongoDB Atlas.
 * Reutiliza a conexão entre invocações de funções serverless (warm starts).
 */

import { MongoClient } from 'mongodb'

const uri = process.env.MONGODB_URI

if (!uri) {
  throw new Error('⚠️  Variável de ambiente MONGODB_URI não definida.')
}

const options = {
  serverSelectionTimeoutMS: 5000,
  connectTimeoutMS:         10000,
}

let clientPromise

if (process.env.NODE_ENV === 'development') {
  // Em desenvolvimento, reutiliza a conexão entre hot-reloads
  if (!global._mongoClientPromise) {
    const client = new MongoClient(uri, options)
    global._mongoClientPromise = client.connect()
  }
  clientPromise = global._mongoClientPromise
} else {
  // Em produção, cada instância serverless mantém sua própria conexão
  const client = new MongoClient(uri, options)
  clientPromise = client.connect()
}

export default clientPromise

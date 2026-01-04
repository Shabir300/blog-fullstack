import mongoose from 'mongoose'

export function initDatabase() {
  const DATABASE_URL = process.env.DATABASE_URL
  const connection = mongoose.connect(DATABASE_URL)
  mongoose.connection.on('open', () => {
    console.log('mongodb is connected on url', DATABASE_URL)
  })
  return connection
}

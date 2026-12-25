const express = require('express')
const { randomUUID } = require('node:crypto')

const app = express()
const id = randomUUID()
const allowedOrigin = process.env.CORS_ORIGIN || 'http://localhost:3000'

app.disable('x-powered-by')

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', allowedOrigin)
  next()
})

app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.get('/api/id', (req, res) => {
  res.json({ message: 'SUCCESS', id })
})

module.exports = app

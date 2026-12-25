const { test, before, after } = require('node:test')
const assert = require('node:assert')
const app = require('./app')

let server
let url

before(async () => {
  server = app.listen(0)
  await new Promise((resolve) => server.once('listening', resolve))
  url = `http://localhost:${server.address().port}`
})

after(() => server.close())

test('health check returns ok', async () => {
  const res = await fetch(`${url}/health`)
  assert.strictEqual(res.status, 200)
})

test('api returns SUCCESS and an id', async () => {
  const res = await fetch(`${url}/api/id`)
  const body = await res.json()
  assert.strictEqual(body.message, 'SUCCESS')
  assert.ok(body.id)
})

test('CORS is not open to everyone', async () => {
  const res = await fetch(`${url}/health`)
  assert.notStrictEqual(res.headers.get('access-control-allow-origin'), '*')
})

import { useEffect, useState } from 'react'

export default function App() {
  const [data, setData] = useState(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch('/api/id')
      .then((res) => {
        if (!res.ok) throw new Error('Request failed')
        return res.json()
      })
      .then(setData)
      .catch(() => setError(true))
  }, [])

  if (error) return <h1>Could not reach the backend</h1>
  if (!data) return <h1>Loading...</h1>

  return (
    <main>
      <h1>{data.message}</h1>
      <p>{data.id}</p>
    </main>
  )
}

import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  const [data, setData] = useState(null)

  useEffect(() => {
    axios.get('http://localhost:8000/api/test-connection')
      .then(res => setData(res.data))
      .catch(err => console.error("Connection failed", err))
  }, [])

  return (
    <div>
      <h1>Backend Status: {data ? data.message : 'Loading...'}</h1>
    </div>
  )
}

export default App

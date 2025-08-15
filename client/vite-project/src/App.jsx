import { gql, useQuery } from '@apollo/client'
import './App.css'

const GET_DATA = gql`
  query GetData {
    getAllStd { id name teacher { id name subject } }
    getAllTeacher { id name subject }
  }
`

function App() {
  const { data, loading, error } = useQuery(GET_DATA)

  if (loading) return <p>Loading...</p>
  if (error) return <p>Error: {error.message}</p>

  return (
    <div style={{ padding: 24 }}>
      <h2>Students</h2>
      <ul>
        {data?.getAllStd?.map((s) => (
          <li key={s.id}>
            {s.name} — Teacher: {s.teacher?.name ?? 'N/A'} ({s.teacher?.subject ?? 'N/A'})
          </li>
        ))}
      </ul>

      <h2>Teachers</h2>
      <ul>
        {data?.getAllTeacher?.map((t) => (
          <li key={t.id}>
            {t.name} — {t.subject}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App

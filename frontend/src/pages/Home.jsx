import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { api, aiApi } from '../api/axios.js'
import StatusPill from '../components/Common/StatusPill.jsx'

async function fetchBackendHealth() {
  const { data } = await api.get('/health')
  return data
}

async function fetchAiHealth() {
  const { data } = await aiApi.get('/health')
  return data
}

export default function Home() {
  const backend = useQuery({
    queryKey: ['backend-health'],
    queryFn: fetchBackendHealth,
    retry: false
  })

  const ai = useQuery({
    queryKey: ['ai-health'],
    queryFn: fetchAiHealth,
    retry: false
  })

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="max-w-xl mx-auto space-y-4"
    >
      <h2 className="text-2xl font-bold">Phase 1 — Connectivity Check</h2>
      <p className="text-gray-400 text-sm">
        This page confirms React ↔ Spring Boot ↔ FastAPI ↔ PostgreSQL are all wired up.
      </p>

      <StatusPill
        label="Spring Boot backend (/api/health)"
        status={backend.isLoading ? 'checking' : backend.isError ? 'error' : 'ok'}
      />
      <StatusPill
        label="FastAPI AI service (/health)"
        status={ai.isLoading ? 'checking' : ai.isError ? 'error' : 'ok'}
      />

      {backend.data && (
        <pre className="glass rounded-xl2 p-4 text-xs overflow-auto">
          {JSON.stringify(backend.data, null, 2)}
        </pre>
      )}
      {ai.data && (
        <pre className="glass rounded-xl2 p-4 text-xs overflow-auto">
          {JSON.stringify(ai.data, null, 2)}
        </pre>
      )}
    </motion.div>
  )
}

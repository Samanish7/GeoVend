export default function StatusPill({ label, status }) {
  const color =
    status === 'ok' ? 'bg-green-500' : status === 'error' ? 'bg-red-500' : 'bg-yellow-500'

  return (
    <div className="glass rounded-xl2 px-4 py-3 flex items-center gap-3">
      <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
      <span className="text-sm">{label}</span>
      <span className="text-xs text-gray-400">{status}</span>
    </div>
  )
}

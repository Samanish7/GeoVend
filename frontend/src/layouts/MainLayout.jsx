import { Outlet } from 'react-router-dom'

export default function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="p-4 glass rounded-b-xl2 flex items-center justify-between">
        <h1 className="text-xl font-semibold tracking-tight">GeoVend</h1>
      </header>
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  )
}

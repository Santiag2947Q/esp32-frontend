"use client"

interface HeaderProps {
  connected: boolean
}

export function Header({ connected }: HeaderProps) {
  return (
    <header className="border-b border-border bg-card shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">🏠 Casa IoT</h1>
            <p className="text-muted-foreground mt-1">Control total de tu hogar</p>
          </div>

          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full transition-colors ${connected ? "bg-green-500" : "bg-red-500"}`} />
            <span className="text-sm font-medium">{connected ? "Conectado" : "Desconectado"}</span>
          </div>
        </div>
      </div>
    </header>
  )
}

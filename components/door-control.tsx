"use client"

interface DoorControlProps {
  title: string
  state: "abierto" | "cerrado" | "loading"
  onOpen: () => Promise<void>
  onClose: () => Promise<void>
}

export function DoorControl({ title, state, onOpen, onClose }: DoorControlProps) {
  const isLoading = state === "loading"
  const isOpen = state === "abierto"

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-sm hover:shadow-md transition-shadow">
      <h3 className="text-lg font-semibold mb-4">{title}</h3>

      <div className="mb-4 p-3 rounded-lg bg-secondary">
        <p className="text-sm text-muted-foreground">Estado:</p>
        <p className="text-lg font-semibold capitalize">
          {isLoading ? "Cargando..." : isOpen ? "Abierto ✓" : "Cerrado ✓"}
        </p>
      </div>

      <div className="flex gap-3">
        <button
          onClick={onOpen}
          disabled={isLoading}
          className="flex-1 bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white py-2 rounded-lg font-semibold transition-colors"
        >
          {isLoading ? "⏳" : "🔓"} Abrir
        </button>
        <button
          onClick={onClose}
          disabled={isLoading}
          className="flex-1 bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white py-2 rounded-lg font-semibold transition-colors"
        >
          {isLoading ? "⏳" : "🔒"} Cerrar
        </button>
      </div>
    </div>
  )
}

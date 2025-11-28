"use client"

import React from "react"

interface LightControlProps {
  name: string
  value: boolean
  onChange: (value: boolean) => Promise<void>
}

export function LightControl({ name, value, onChange }: LightControlProps) {
  const [loading, setLoading] = React.useState(false)

  const handleToggle = async () => {
    setLoading(true)
    try {
      await onChange(!value)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-card rounded-lg border border-border p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold">{name}</h3>
          <p className="text-sm text-muted-foreground">{value ? "✓ Encendida" : "✗ Apagada"}</p>
        </div>

        <button
          onClick={handleToggle}
          disabled={loading}
          className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
            value ? "bg-primary" : "bg-muted"
          } ${loading ? "opacity-50" : ""}`}
        >
          <span
            className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
              value ? "translate-x-7" : "translate-x-1"
            }`}
          />
        </button>
      </div>
    </div>
  )
}

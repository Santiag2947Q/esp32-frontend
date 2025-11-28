"use client"

import React from "react"

interface SensorControlProps {
  icon: string
  title: string
  description: string
  active: boolean
  onToggle: (value: boolean) => Promise<void>
}

export function SensorControl({ icon, title, description, active, onToggle }: SensorControlProps) {
  const [loading, setLoading] = React.useState(false)

  const handleToggle = async () => {
    setLoading(true)
    try {
      await onToggle(!active)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-card rounded-lg border border-border p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-2xl mb-2">{icon}</div>
          <h3 className="font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>

        <button
          onClick={handleToggle}
          disabled={loading}
          className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
            active ? "bg-green-600" : "bg-muted"
          } ${loading ? "opacity-50" : ""}`}
        >
          <span
            className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
              active ? "translate-x-7" : "translate-x-1"
            }`}
          />
        </button>
      </div>
    </div>
  )
}

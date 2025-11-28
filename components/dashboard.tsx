"use client"

import type { DeviceState } from "@/lib/esp32-config"
import { DoorControl } from "./door-control"
import { LightControl } from "./light-control"
import { SensorControl } from "./sensor-control"
import { Header } from "./header"

interface DashboardProps {
  state: DeviceState
  connected: boolean
  onDoor: (door: "principal" | "garage", action: "open" | "close") => Promise<void>
  onLight: (room: "cocina" | "sala" | "dorm", value: boolean) => Promise<void>
  onPIR: (value: boolean) => Promise<void>
  onUltrasonico: (value: boolean) => Promise<void>
  onSafeMode: () => Promise<void>
}

export function Dashboard({ state, connected, onDoor, onLight, onPIR, onUltrasonico, onSafeMode }: DashboardProps) {
  return (
    <div className="min-h-screen bg-background">
      <Header connected={connected} />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* PUERTAS */}
          <div className="lg:col-span-2">
            <div className="grid gap-4">
              <DoorControl
                title="🚪 Puerta Principal"
                state={state.principal}
                onOpen={() => onDoor("principal", "open")}
                onClose={() => onDoor("principal", "close")}
              />
              <DoorControl
                title="🚗 Puerta Garaje"
                state={state.garage}
                onOpen={() => onDoor("garage", "open")}
                onClose={() => onDoor("garage", "close")}
              />
            </div>
          </div>

          {/* MODO SEGURO */}
          <div className="bg-card rounded-lg border border-border p-6 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">🛡️ Modo Seguro</h3>
            <button
              onClick={onSafeMode}
              className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              Activar Modo Seguro
            </button>
          </div>
        </div>

        {/* LUCES */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">💡 Luces</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <LightControl name="Cocina" value={state.cocina} onChange={(val) => onLight("cocina", val)} />
            <LightControl name="Sala" value={state.sala} onChange={(val) => onLight("sala", val)} />
            <LightControl name="Dormitorio" value={state.dorm} onChange={(val) => onLight("dorm", val)} />
          </div>
        </div>

        {/* SENSORES */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">👁️ Sensores</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SensorControl
              icon="👁️"
              title="Sensor PIR"
              description="Detector de movimiento"
              active={state.pir}
              onToggle={onPIR}
            />
            <SensorControl
              icon="📡"
              title="Ultrasonico"
              description="Auto-abrir garaje"
              active={state.ultrasonico}
              onToggle={onUltrasonico}
            />
          </div>
        </div>
      </main>
    </div>
  )
}

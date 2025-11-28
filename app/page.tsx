"use client"

import { useState, useEffect, useCallback } from "react"
import { Dashboard } from "@/components/dashboard"
import { type DeviceState, initialDeviceState } from "@/lib/esp32-config"
import { backendAPI } from "@/lib/backend-api"

export default function Home() {
  const [state, setState] = useState<DeviceState>(initialDeviceState)
  const [connected, setConnected] = useState(false)

  useEffect(() => {
    const checkConnection = async () => {
      try {
        const response = await backendAPI.checkStatus()
        const data = await response.json()
        setConnected(data.status === "connected")
      } catch {
        setConnected(false)
      }
    }

    checkConnection()
    const interval = setInterval(checkConnection, 10000)
    return () => clearInterval(interval)
  }, [])

  const handleDoor = useCallback(async (door: "principal" | "garage", action: "open" | "close") => {
    setState((prev) => ({
      ...prev,
      [door]: "loading" as const,
    }))

    try {
      if (door === "principal") {
        if (action === "open") await backendAPI.openPrincipal()
        else await backendAPI.closePrincipal()
      } else {
        if (action === "open") await backendAPI.openGarage()
        else await backendAPI.closeGarage()
      }

      setState((prev) => ({
        ...prev,
        [door]: action === "open" ? "abierto" : "cerrado",
      }))
    } catch (error) {
      console.error(`Error controlando puerta: ${error}`)
    }
  }, [])

  const handleLight = useCallback(async (room: "cocina" | "sala" | "dorm", value: boolean) => {
    try {
      await backendAPI.toggleLight(room, value ? "on" : "off")
      setState((prev) => ({
        ...prev,
        [room]: value,
      }))
    } catch (error) {
      console.error(`Error controlando luz: ${error}`)
    }
  }, [])

  const handlePIR = useCallback(async (value: boolean) => {
    try {
      await backendAPI.setPIR(value ? "on" : "off")
      setState((prev) => ({
        ...prev,
        pir: value,
      }))
    } catch (error) {
      console.error(`Error controlando PIR: ${error}`)
    }
  }, [])

  const handleUltrasonico = useCallback(async (value: boolean) => {
    try {
      await backendAPI.setUltrasonico(value ? "on" : "off")
      setState((prev) => ({
        ...prev,
        ultrasonico: value,
      }))
    } catch (error) {
      console.error(`Error controlando ultrasonico: ${error}`)
    }
  }, [])

  const handleSafeMode = useCallback(async () => {
    try {
      await backendAPI.activateSafeMode()
      setState((prev) => ({
        ...prev,
        principal: "cerrado",
        garage: "cerrado",
        cocina: false,
        sala: false,
        dorm: false,
        pir: true,
        ultrasonico: false,
      }))
    } catch (error) {
      console.error(`Error activando modo seguro: ${error}`)
    }
  }, [])

  return (
    <Dashboard
      state={state}
      connected={connected}
      onDoor={handleDoor}
      onLight={handleLight}
      onPIR={handlePIR}
      onUltrasonico={handleUltrasonico}
      onSafeMode={handleSafeMode}
    />
  )
}

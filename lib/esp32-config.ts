// Configuración centralizada para conectar con tu ESP32
// Reemplaza con la IP de tu ESP32

export const ESP32_CONFIG = {
  // IP local de tu ESP32 (ej: http://192.168.1.100)
  BASE_URL: process.env.NEXT_PUBLIC_ESP32_URL || "http://192.168.4.1",
  TIMEOUT: 5000,
  RETRY_ATTEMPTS: 3,
}

export interface DeviceState {
  principal: "abierto" | "cerrado" | "loading"
  garage: "abierto" | "cerrado" | "loading"
  cocina: boolean
  sala: boolean
  dorm: boolean
  pir: boolean
  ultrasonico: boolean
  temperatura?: number
  humedad?: number
  distancia?: number
}

export const initialDeviceState: DeviceState = {
  principal: "cerrado",
  garage: "cerrado",
  cocina: false,
  sala: false,
  dorm: false,
  pir: false,
  ultrasonico: false,
  temperatura: 0,
  humedad: 0,
  distancia: 0,
}

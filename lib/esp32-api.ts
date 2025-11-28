import { ESP32_CONFIG } from "./esp32-config"

async function fetchWithRetry(url: string, options: RequestInit = {}, retries = 3): Promise<Response> {
  try {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), ESP32_CONFIG.TIMEOUT)

    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    })

    clearTimeout(timeoutId)
    return response
  } catch (error) {
    if (retries > 0) {
      await new Promise((r) => setTimeout(r, 500))
      return fetchWithRetry(url, options, retries - 1)
    }
    throw error
  }
}

export const esp32API = {
  // PUERTAS
  async openPrincipal() {
    return fetchWithRetry(`${ESP32_CONFIG.BASE_URL}/principal/open`)
  },

  async closePrincipal() {
    return fetchWithRetry(`${ESP32_CONFIG.BASE_URL}/principal/close`)
  },

  async openGarage() {
    return fetchWithRetry(`${ESP32_CONFIG.BASE_URL}/garage/open`)
  },

  async closeGarage() {
    return fetchWithRetry(`${ESP32_CONFIG.BASE_URL}/garage/close`)
  },

  // LUCES
  async toggleLight(room: "cocina" | "sala" | "dorm", state: "on" | "off") {
    return fetchWithRetry(`${ESP32_CONFIG.BASE_URL}/${room}/${state}`)
  },

  // PIR
  async setPIR(state: "on" | "off") {
    return fetchWithRetry(`${ESP32_CONFIG.BASE_URL}/pir/${state}`)
  },

  // ULTRASONICO
  async setUltrasonico(state: "on" | "off") {
    return fetchWithRetry(`${ESP32_CONFIG.BASE_URL}/ultra/${state}`)
  },

  // MODO SEGURO
  async activateSafeMode() {
    return fetchWithRetry(`${ESP32_CONFIG.BASE_URL}/modo/seguro`)
  },
}

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3000"

export const backendAPI = {
  async openPrincipal() {
    return fetch(`${BACKEND_URL}/api/door/principal/open`)
  },
  async closePrincipal() {
    return fetch(`${BACKEND_URL}/api/door/principal/close`)
  },
  async openGarage() {
    return fetch(`${BACKEND_URL}/api/door/garage/open`)
  },
  async closeGarage() {
    return fetch(`${BACKEND_URL}/api/door/garage/close`)
  },
  async toggleLight(room: "cocina" | "sala" | "dorm", action: "on" | "off") {
    return fetch(`${BACKEND_URL}/api/light/${room}/${action}`)
  },
  async setPIR(action: "on" | "off") {
    return fetch(`${BACKEND_URL}/api/sensor/pir/${action}`)
  },
  async setUltrasonico(action: "on" | "off") {
    return fetch(`${BACKEND_URL}/api/sensor/ultra/${action}`)
  },
  async activateSafeMode() {
    return fetch(`${BACKEND_URL}/api/safe-mode`)
  },
  async checkStatus() {
    return fetch(`${BACKEND_URL}/api/status`)
  },
}

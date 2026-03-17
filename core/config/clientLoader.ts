import { headers } from "next/headers"

export async function getClientConfig() {
  const headerList = await headers()
  const host = headerList.get("host") || ""

  console.log("host:", host)

  let clientId = process.env.NEXT_PUBLIC_CLIENT_ID || "client1"

  const hostname = host.split(":")[0]
  const parts = hostname.split(".")

  if (hostname.includes("localhost")) {
    if (parts.length > 1) {
      clientId = parts[0] // client1.localhost
    }
  }

  else if (!hostname.includes("vercel.app") && parts.length > 2) {
    clientId = parts[0] // client1.yourdomain.com
  }

  console.log("clientId:", clientId)

try {
  const configModule = await import(`@/clients/${clientId}/config.json`)
  return configModule.default
} catch (err) {
  console.error("Config not found, falling back to client1")

  const fallbackModule = await import(`@/clients/client1/config.json`)
  return fallbackModule.default
}
}
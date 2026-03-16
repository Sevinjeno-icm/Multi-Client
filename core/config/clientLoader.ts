import { ClientConfig } from "@/types/clientConfig"
import { headers } from "next/headers"

export async function getClientConfig(): Promise<ClientConfig> {

  const headerList = await headers()
  const host = headerList.get("host")

  console.log("host", host)

  let clientId = process.env.NEXT_PUBLIC_CLIENT_ID || "default"

  if (host) {
    const hostname = host.split(":")[0]
    const parts = hostname.split(".")

    if (parts.length > 1 && parts[0] !== "localhost") {
      clientId = parts[0]
    }
    console.log("parts",parts);
    console.log("hostname",hostname);
  }

  if (!clientId) {
    throw new Error("Client ID not found")
  }

  console.log("clientId", clientId)

  const config = await import(`@/clients/${clientId}/config.json`)

  return config.default as ClientConfig
}
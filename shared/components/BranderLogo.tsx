import { getClientConfig } from "@/core/config/clientLoader"
import Image from "next/image"

export default async function BrandLogo() {

  const { assets } = await getClientConfig()

  return (
    <Image
      src={assets.logo}
      alt="Client Logo"
      width={120}
      height={40}
      priority
      sizes="120px"
    />
  )
}
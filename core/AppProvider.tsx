"use client"

import React from "react"
import { ThemeProvider } from "@mui/material/styles"
import { createAppTheme } from "@/theme/createTheme"
import { ClientConfig } from "@/types/clientConfig"
import ThemeRegistry from "@/theme/ThemeRegistry"

type Props = {
  children: React.ReactNode
  config: ClientConfig
}

const AppProvider = ({ children, config }: Props) => {

  const theme = createAppTheme(config)

  return (

    <ThemeRegistry>
      <ThemeProvider theme={theme}>
        {children}
      </ThemeProvider>
    </ThemeRegistry>
  )
}

export default AppProvider
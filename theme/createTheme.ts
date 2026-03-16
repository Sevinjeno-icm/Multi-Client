import { createTheme } from "@mui/material/styles"

// Dynamic Multi Client Theme Engine

export function createAppTheme(config:any) {

  return createTheme({
    palette: {
      primary: {
        main: config.theme.primary
      },
      secondary: {
        main: config.theme.secondary
      }
    },
    typography: {
      fontFamily: config.typography.fontFamily
    }
  })

}


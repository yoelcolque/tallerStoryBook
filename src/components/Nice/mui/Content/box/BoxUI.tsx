import { Box } from "@mui/material"
import type { ReactNode } from "react"


interface BoxUIProps {
  children: ReactNode
  text?: string
  xs: "column" | "row"
  sm: "column" | "row"
}

export default function BoxUI({children, text, xs, sm }:BoxUIProps) {
  return (
    <Box
        sx={{
        display: 'flex',
        flexDirection: { xs: xs, sm: sm },
        gap: 2,
        justifyContent: 'center',
        alignItems: 'center',
        mb: 3,
        }}
    >
     {children}
     {text}
    </Box>
  )
}

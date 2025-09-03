import { Paper, useTheme} from "@mui/material";
import type { ReactNode } from "react";


interface PaperUIProps {
    children: ReactNode,
    elevation: number,
    color: "error" | "primary" | "secondary" | "success" | "info" | "warning",
}

export default function PaperUI({children, elevation,color}:PaperUIProps) {
    const theme = useTheme();
    return (
        <Paper
            elevation={elevation}
            variant='elevation'
            sx={{
            width: '100%',
            maxWidth: 900,
            margin: 'auto',
            padding: { xs: 2, sm: 4, md: 6 },
            borderRadius: 2,
            bgcolor: theme.palette[color].main,
            boxShadow: 3,
            }}
        > 
        {children}
        </Paper>
    )
}

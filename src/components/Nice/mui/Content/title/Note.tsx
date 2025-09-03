import { Typography, useTheme } from "@mui/material";

interface NoteProps {
    text: string
    color: "error" | "primary" | "secondary" | "success" | "info" | "warning",
}

export default function Note({text,color}:NoteProps) {
  const theme = useTheme();
  
  return (
    <Typography
      variant="body1"
      sx={{
        textAlign: 'center',
        color: theme.palette[color].main,
        mt: 2,
      }}
    >
    {text}
    </Typography>
  )
}


    
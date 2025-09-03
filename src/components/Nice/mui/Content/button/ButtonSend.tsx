import {Button, useTheme} from "@mui/material"

interface ButtonProps {
    onButtonClick: ()=> void,
    textContend: string,
    color: "error" | "primary" | "secondary" | "success" | "info" | "warning",
}

export default function ButtonSend({onButtonClick, textContend:text, color}:ButtonProps) {
  const theme = useTheme();
    
  return (
    <Button
        variant="contained"
        onClick={onButtonClick}
        
        sx={{
          color: theme.palette[color].main,
          fontSize: { xs: '1rem', sm: '1.25rem' },
          padding: { xs: '8px 16px', sm: '12px 24px' },
        }}
    >
      {text}
    </Button>
  )
}


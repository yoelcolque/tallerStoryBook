import { Stack } from "@mui/material";
import Alert from '@mui/material/Alert';


interface AlertProps{
  severity: "success" | "info" | "warning" | "error",
  text: string
}

export default function AlertUI({severity, text}:AlertProps) {
    return (
        <Stack sx={{ width: '100%' }} spacing={2}>
          <Alert severity={severity}> {text}</Alert>
        </Stack>
      );
}

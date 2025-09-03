import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Iconify from '../iconfy/Iconify';
import { useTheme } from '@mui/material';

interface TextFieldUI{
    text : string;
    icon : string;
    color: "error" | "primary" | "secondary" | "success" | "info" | "warning"
    span : string;
}

export default function TextFieldUI({text,icon,color,span}: TextFieldUI) {
    const theme = useTheme();

    return (
        <Box sx={{ display: 'flex', alignItems: 'flex-end' }}>
            <Iconify icon={icon} size={55} color={theme.palette[color].main}></Iconify>
            <TextField 
                id="input-with-sx" 
                label={text} 
                variant="standard"
                helperText={span}
                sx={{
                    '& .MuiInputBase-root': {
                    color: theme.palette[color].main,
                    },
                    '& .MuiInputLabel-root': {
                    color: theme.palette[color].main,
                    },
                    '& .MuiInput-underline:before': {
                    borderBottomColor: theme.palette[color].main,
                    },
                    '& .MuiFormHelperText-root': {
                        color: theme.palette[color].main,
                    },
                }}
            />

        </Box>
    );
}
import { Typography, useTheme } from "@mui/material";

interface TitleProps {
    title:string,
    color: "error" | "primary" | "secondary" | "success" | "info" | "warning",

}

export default function TitleUI({title,color}:TitleProps ){
    const theme = useTheme();
    return (
        <Typography
            variant="h4"
            sx={{
            color: theme.palette[color].main,
            fontWeight: 'bold',
            textAlign: 'center',
            mb: 3,
            fontSize: { xs: '1.5rem', sm: '2rem', md: '2.5rem' },
            }}
        >
        {title}
        </Typography>
    )
}

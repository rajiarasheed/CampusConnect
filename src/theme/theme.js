import { createTheme } from "@mui/material";

const theme=createTheme({
    typography:{
        fontFamily:"Roboto, Arial, sans-serif"
    },
    palette:{
        primary:{
            main:'#05c998',
        },
        secondary:{
            main:'#048537'
        },
        other:{
            main:'#e72620'
        }
    }
})
export default theme
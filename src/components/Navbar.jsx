import { Grass } from '@mui/icons-material'
import { AppBar, InputBase, styled, Toolbar, Typography } from '@mui/material'
import React from 'react'

export const Navbar = () => {
  const StyledToolbar=styled(Toolbar)({
    display:"flex",
    justifyContent:"space-between"
  })
  const Search=styled("div")(({theme})=>({
    backgroundColor:"white",
    padding:"4px 10px",
    borderRadius:"10px",
    // borderRadius:theme.shape.borderRadius,
    width:"40%"
  }))
  const Icons=styled("div")(({theme})=>({
    backgroundColor:"white"
  }))
  return (
    <AppBar>
      <StyledToolbar>
        <Typography variant='h6' sx={{display:{xs:"none",sm:"block"}}}>CAMPUS CONNECT</Typography>
        <Grass sx={{display:{xs:"block",sm:"none"}}}/>
        <Search><InputBase placeholder='search...'/></Search>
        <Icons>Icons</Icons>
      </StyledToolbar>
    </AppBar>
  )
}

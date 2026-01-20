import { Grass, Height, LightModeOutlined, Mail } from "@mui/icons-material";
import {
  AppBar,
  Avatar,
  Badge,
  InputBase,
  Menu,
  MenuItem,
  styled,
  Switch,
  Toolbar,
  Typography,
} from "@mui/material";
import React, { useState } from "react";

export const Navbar = () => {
  const StyledToolbar = styled(Toolbar)({
    display: "flex",
    justifyContent: "space-between",
  });
  const Search = styled("div")(({ theme }) => ({
    backgroundColor: "white",
    padding: "4px 10px",
    borderRadius: "10px",
    // borderRadius:theme.shape.borderRadius,
    width: "40%",
  }));
  const Icons = styled("div")(({ theme }) => ({
    display: "none",
    gap: "20px",
    alignItems: "center",
    [theme.breakpoints.up("sm")]: {
      display: "flex",
    },
  }));
  const UserBox = styled("div")(({ theme }) => ({
    display: "flex",
    gap: "10px",
    alignItems: "center",
    [theme.breakpoints.up("sm")]: {
      display: "none",
    },
  }));
  const [open,setOpen]=useState(false)
  return (
    <AppBar>
      <StyledToolbar>
        <Typography variant="h6" sx={{ display: { xs: "none", sm: "block" } }}>
          CAMPUS CONNECT
        </Typography>
        <Grass sx={{ display: { xs: "block", sm: "none" } }} />
        <Search>
          <InputBase placeholder="search..." />
        </Search>
        <Icons>
          <LightModeOutlined />
          <Switch />
          <Avatar
            sx={{ height: "30px", width: "30px" }}
            src="https://www.pexels.com/photo/woman-in-gray-blazer-5717550/"
            onClick={(e)=>setOpen(true)}
          ></Avatar>
        </Icons>
        <UserBox onClick={(e)=>setOpen(true)}>
          <Avatar
            sx={{ height: "30px", width: "30px" }}
            src="https://www.pexels.com/photo/woman-in-gray-blazer-5717550/"
          ></Avatar>
          <Typography variant="span">John Doe</Typography>
        </UserBox>
      </StyledToolbar>
      <Menu
        id="demo-positioned-menu"
        aria-labelledby="demo-positioned-button"
        open={open}
        onClose={(e)=>setOpen(false)}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
       
        <MenuItem>Profile</MenuItem>
        <MenuItem>My account</MenuItem>
        <MenuItem>Logout</MenuItem>
      </Menu>
    </AppBar>
  );
};

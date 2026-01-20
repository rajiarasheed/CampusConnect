import { Box, Paper, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography, Divider } from "@mui/material";
import { HomeOutlined, MenuBookOutlined, CalendarMonthOutlined, MailOutline, HistoryEduOutlined, AssessmentOutlined, SettingsOutlined, PersonOutline } from "@mui/icons-material";

export const Sidebar = () => {
  return (
    <Box
      sx={{
        width: 260,
        position: "fixed",
        // height: "100vh",
        display: { xs: "none", sm: "block" },
        left: 0,
        
        top: "64px",        // <-- offset below navbar
    height: "calc(100vh - 64px)", // fill remaining space
    p:4
      }}
    >
      <Paper sx={{ p: 2, height: "100%",borderRadius:2,overflowY:"auto", }}>
        <Typography fontWeight={600} mb={1}>
          Navigation
        </Typography>
        <Divider sx={{ width: "98%", my: 1, mx: "auto" }} />
        <List>
          {[
            { text: "Home", icon: <HomeOutlined /> },
            { text: "Subject", icon: <MenuBookOutlined /> },
            { text: "Events", icon: <CalendarMonthOutlined /> },
            // { text: "Mail", icon: <MailOutline /> },
            // { text: "Exams", icon: <HistoryEduOutlined /> },
            { text: "Report", icon: <AssessmentOutlined /> },
            { text: "Settings", icon: <SettingsOutlined /> },
            { text: "Profile", icon: <PersonOutline /> },
          ].map((item) => (
            <ListItem key={item.text} disablePadding>
              <ListItemButton>
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        
      </Paper>
    </Box>
  );
};

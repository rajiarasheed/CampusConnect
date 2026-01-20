import { Box, Paper, Typography, Divider, Stack } from "@mui/material";
import EventIcon from "@mui/icons-material/Event";

export const RightPanel = () => {
  return (
    <Box
      sx={{
        width: 300,
        position: "fixed",
        top: "64px", // offset below navbar
        right: 0,
        height: "calc(100vh - 64px)", // only screen height minus navbar
        display: { xs: "none", md: "block" },
        p: 4, // optional padding so paper doesn't touch edges
      }}
    >
      <Paper
        sx={{
          p: 3,
          height: "100%",
          borderRadius: 2, // rounded corners
          overflowY: "auto", // scroll if content is long
        }}
      >
        <Typography fontWeight={600} mb={1}>
          Upcoming
        </Typography>
        <Divider sx={{ width: "98%", my: 1, mx: "auto" }} />

        <Stack spacing={2} mt={1}>
          <Stack direction="row" alignItems="center" gap={2}>
            <EventIcon fontSize="small" />
            <Typography variant="body2">Assignment Due – Tomorrow</Typography>
          </Stack>
          <Stack direction="row" alignItems="center" gap={2}>
            <EventIcon fontSize="small" />
            <Typography variant="body2">Seminar – Friday</Typography>
          </Stack>
        </Stack>
      </Paper>
    </Box>
  );
};

import { Box } from "@mui/material";
import React from "react";

export const RightPanel = () => {
  return (
    <Box bgcolor="lightcoral" flex={2} p={2} sx={{display:{xs:"none",sm:"block"}}}>
      RightPanel
    </Box>
  );
};

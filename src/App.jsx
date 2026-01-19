import { Box, Stack } from "@mui/material";
import { Feed } from "./components/Feed";
import {Navbar} from "./components/Navbar";
import { RightPanel } from "./components/RightPanel";
import { Sidebar } from "./components/Sidebar";

function App() {
  return (
    <Box>
      <Navbar position="sticky"/>
      <Stack direction="row" >
        <Sidebar />
        <Feed />
        <RightPanel />
      </Stack>
    </Box>
  );
}

export default App;

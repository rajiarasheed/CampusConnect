import { Box, Toolbar } from "@mui/material";
import { Navbar } from "./components/Navbar";
import { Sidebar } from "./components/Sidebar";
import { Feed } from "./components/Feed";
import { RightPanel } from "./components/RightPanel";

function App() {
  return (
    <Box minHeight="100vh">
      <Navbar position="sticky" />
      <Toolbar />

      {/* Sidebar fixed */}
      <Sidebar />

      {/* RightPanel fixed */}
      <RightPanel />

      {/* Feed in the middle */}
      <Box
        sx={{
          p: 2,
          // full width on xs, with margins on md+
          ml: { xs: 0, sm: "260px" }, // sidebar width
          mr: { xs: 0, md: "300px" }, // right panel width
        }}
      >
        <Feed />
      </Box>
      {/* <Add/> */}
    </Box>
  );
}

export default App;

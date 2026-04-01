import { Routes, Route, Navigate } from "react-router-dom";
import { Box, Button } from "@mui/material";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ActivityForm from "./components/ActivityForm";
import ActivityList from "./components/ActivityList";
import ActivityDetail from "./components/ActivityDetails";

function App() {

  const token = localStorage.getItem("token");

  const ActivitiesPage = () => (
    <Box sx={{ p: 3 }}>

      <Button
        variant="contained"
        color="secondary"
        sx={{ mb: 3 }}
        onClick={() => {
          localStorage.removeItem("token");
          window.location.href = "/";
        }}
      >
        LOGOUT
      </Button>

      <ActivityForm onActivityAdded={() => window.location.reload()} />

      <ActivityList />

    </Box>
  );

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/activities"
        element={token ? <ActivitiesPage /> : <Navigate to="/" replace />}
      />

      <Route
        path="/activities/:id"
        element={token ? <ActivityDetail /> : <Navigate to="/" replace />}
      />
    </Routes>
  );
}

export default App;
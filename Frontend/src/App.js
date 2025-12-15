import './App.css';
import Landing from './pages/landing';
import Mechanic from "./pages/mech"
import Store from "./pages/store"
import Nav from './Components/nav';
import Home from './pages/home';
import MechanicForm from './pages/BecomeMech';
import {jwtDecode} from "jwt-decode";
import { AppBar, Button, Toolbar } from "@mui/material";
import HomeRepairServiceIcon from '@mui/icons-material/HomeRepairService';
import TimeToLeaveIcon from '@mui/icons-material/TimeToLeave';
import Divider from "@mui/material/Divider";
import StoreIcon from '@mui/icons-material/Store';
import { BrowserRouter, Routes, Route, Navigate} from "react-router"
import { useEffect, useState} from 'react';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import AccountSettingsPage from './pages/UserForm';

function App() {

const [Logged, setLogged] = useState(false);
const [loading, setLoading] = useState(true);

useEffect(() => {
  const token = localStorage.getItem("token");
  if (!token) {
    setLogged(false);
    setLoading(false);
    return;
  }

  try {
    const decoded = jwtDecode(token);
    const expiresAt = decoded.exp * 1000 - Date.now();
    if (expiresAt <= 0) {
      localStorage.removeItem("token");
      setLogged(false);
      setLoading(false);
      return;
    }

    setLogged(true);
    setLoading(false);

    const timer = setTimeout(() => {
      localStorage.removeItem("token");
      setLogged(false);
    }, expiresAt);

    return () => clearTimeout(timer);
  } catch (err) {
    console.error("Invalid token:", err);
    localStorage.removeItem("token");
    setLogged(false);
    setLoading(false);
  }
}, []);
const handleLogout = ()=> { 
  localStorage.removeItem("token")
   window.location.href = ("/landing") }

  return (
    <BrowserRouter>
      <AppBar
        position="sticky"
        sx={{
          backgroundColor: "#4CAF50", // Green
        }}
      >
        <Toolbar sx={{ justifyContent: "center", gap: 2 }}>
          <Divider orientation="vertical" flexItem />
          <TimeToLeaveIcon/><Nav to="/" label="Home" />
            <Divider orientation="vertical" flexItem />
          <HomeRepairServiceIcon/><Nav to="/mech" label="Mechanics" />
            <Divider orientation="vertical" flexItem />
          <StoreIcon/><Nav to="/store" label="Store" />
          <Divider orientation="vertical" flexItem />

        <AccountCircleIcon/> <Nav to="/EditUser" label="Account"/>
        <Divider orientation="vertical" flexItem />
          {/* Logout Button */}
        <Button
          variant="contained"
          color="secondary"
          onClick={handleLogout}
          sx={{ marginLeft: 2 }}
        >
          Logout
        </Button>
        </Toolbar>

      </AppBar>

{loading ? <div>Loading...</div> :
      <div style={{ padding: "2rem" }}>
        <Routes>
          <Route path="/" element={Logged ? <Home/>: <Navigate to="/landing" replace/> } />
          <Route path="/landing" element={<Landing/>}/>
          <Route path="/Mechanic-Registration" element={Logged ? <MechanicForm/>: <Navigate to="/landing" replace/>}/>
          <Route path="/mech" element={Logged ? <Mechanic /> : <Navigate to="/landing" replace/>} />
          <Route path="/store" element={Logged ? <Store /> : <Navigate to="/landing" replace/>} />
          <Route path="/EditUser" element={Logged ? <AccountSettingsPage/> : <Navigate to="/landing" replace/>}/>
        </Routes>
      </div>
}
    </BrowserRouter>
  );
}

export default App;

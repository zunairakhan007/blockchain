// App.jsx
import { Routes, Route, Link } from "react-router-dom";
import AdminSignIn from "./pages/auth/AdminSignIn";
import UserSignIn from "./pages/auth/UserSignIn"
import AssetHistory from "./pages/User/AssetHistory";
import UserDashboard from "./pages/user/UserDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ViewAssets from "./pages/user/ViewAssets";

import RegisterImage from "./pages/user/RegisterImage";


export default function App() {
  return (
    <div>
      {/* Routes */}
      <Routes>
        <Route path="/" element={<UserSignIn />} />
         <Route path="/AdminSignIn" element={<AdminSignIn />} />
        <Route path="/assetHistory" element={<AssetHistory />} />
        <Route path="/userDashboard" element={<UserDashboard/>} />
        <Route path="/AdminDashboard" element={<AdminDashboard/>} />
        <Route path="/RegisterImage" element={<RegisterImage/>} />
        <Route path="/ViewAssets" element={<ViewAssets/>} />

      </Routes>
    </div>
  );
}

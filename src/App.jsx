import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Task from "./pages/Task";
import Journal from "./pages/Journal";
import Chats from "./pages/Chats";
import Profile from "./pages/Profile";

const RequireSession = ({ children }) => {
  const uid = sessionStorage.getItem("uid");

  if (!uid || uid === "undefined") {
    return <Navigate to="/" replace />;
  }

  return children;
};

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route
          path="/task/:user_name"
          element={
            <RequireSession>
              <Task />
            </RequireSession>
          }
        />
        <Route
          path="/journal/:user_name"
          element={
            <RequireSession>
              <Journal />
            </RequireSession>
          }
        />
        <Route
          path="/chats/:user_name"
          element={
            <RequireSession>
              <Chats />
            </RequireSession>
          }
        />
        <Route
          path="/profile/:user_name"
          element={
            <RequireSession>
              <Profile />
            </RequireSession>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;

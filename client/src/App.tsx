import { Link, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

function App() {
  const { user } = useAuth();
  if (user) {
    return <Navigate to={`/${user.role}/dashboard`} replace={true} />
  }
  return (
    <div>
      <Link to="/login">Login</Link>
      <br />
      <Link to="/register">Register</Link>
    </div>
  );
}

export default App;

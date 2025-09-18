import Navbar from "../components/Navbar";
import Dashboard from "./Dashboard";

const DashboardPage = () => {
  const urlParams = new URLSearchParams(window.location.search);
  const token = urlParams.get("token"); // GitHub OAuth token

  if (!token) {
    window.location.href = "/"; // redirect to home if not logged in
    return null;
  }

  return (
    <div>
      <Navbar />
      <Dashboard token={token} />
    </div>
  );
};

export default DashboardPage;

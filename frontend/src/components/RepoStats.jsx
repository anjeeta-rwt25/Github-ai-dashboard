import { useEffect, useState } from "react";
import RepoStats from "./RepoStats"; // use your component here

const Dashboard = ({ token }) => {
  const [repos, setRepos] = useState([]);

  useEffect(() => {
    if (token) {
      fetch(`http://localhost:5000/repos?token=${token}`)
        .then(res => res.json())
        .then(data => setRepos(data))
        .catch(err => console.log(err));
    }
  }, [token]);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Your GitHub Repositories</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {repos.map(repo => <RepoStats key={repo.id} repo={repo} />)}
      </div>
    </div>
  );
};

export default Dashboard;

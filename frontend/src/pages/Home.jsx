import Navbar from "../components/Navbar";
import LoginButton from "../components/LoginButton";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-400 to-indigo-600 text-white flex flex-col items-center justify-center">
      <Navbar />
      <div className="text-center space-y-6">
        <h1 className="text-5xl font-bold animate-bounce">GitHub Portfolio Analyzer</h1>
        <p className="text-lg">Analyze your GitHub repos and improve your coding profile</p>
        <LoginButton />
      </div>
    </div>
  );
};

export default Home;

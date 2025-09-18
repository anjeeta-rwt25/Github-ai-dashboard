import Navbar from "../components/Navbar";

const Features = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-4xl mx-auto p-6 space-y-4">
        <h1 className="text-4xl font-bold">Features</h1>
        <ul className="list-disc list-inside text-gray-700">
          <li>Login via GitHub OAuth</li>
          <li>Fetch all repositories and display statistics</li>
          <li>Visual cards with repo details: stars, forks, description</li>
          <li>Analyze top 3 languages used and contribution patterns</li>
          <li>Modern animated UI with hover effects</li>
        </ul>
      </div>
    </div>
  );
};

export default Features;

import Navbar from "../components/Navbar";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-4xl font-bold mb-4">About This Project</h1>
        <p className="text-lg text-gray-700">
          GitHub Portfolio Analyzer helps developers understand their coding patterns, top repos,
          and contribution stats. Ideal for improving your GitHub profile for jobs and internships.
        </p>
      </div>
    </div>
  );
};

export default About;

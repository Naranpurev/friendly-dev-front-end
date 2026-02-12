import { Link } from "react-router";

const AboutPreview = () => {
  return (
    <section className="mt-12 p-10 flex flex-col items-center gap-8 bg-gray-900 md:flex-row">
      <img
        src="/images/profile.jpg"
        alt="profile"
        className="w-32 h-32 rounded-full object-cover border-4 border-blue-500 shadow-md"
      />
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">About Me</h2>
        <p className="text-gray-200 mb-4 max-w-4xl">
          I'm a passionate web developer with a knack for creating friendly and
          intuitive web experiences.
        </p>
        <Link to="/about" className="text-sm inline-block text-blue-400 hover:underline">Learn More About Me</Link>
      </div>
    </section>
  );
};

export default AboutPreview;

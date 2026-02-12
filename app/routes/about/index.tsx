const AboutPage = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 bg-gray-900">
      <div className="flex flex-col md:flex-row md:items-start items-center gap-10 mb-12">
        <img
          src="/images/profile.jpg"
          alt="profile"
          className="w-40 h-40 rounded-full object-cover border-4 border-blue-500 shadow-md"
        />
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Hey, I'm Narka</h1>
          <p className="text-gray-300 text-lg">
            I'm a passionate web developer with a knack for creating friendly
            and intuitive web experiences. With a background in computer science
            and a love for coding, I specialize in building modern, responsive
            websites that not only look great but also provide seamless user
            experiences.
          </p>
        </div>
      </div>
      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-white mb-4">My Mission</h2>
        <p className="text-gray-300 leading-relaxed">
          My mission is to empower individuals and businesses to establish a
          strong online presence through friendly and accessible web solutions.
          I believe that technology should be approachable for everyone, and I
          strive to create websites that are not only visually appealing but
          also easy to navigate and use.
        </p>
      </div>

      <h2 className="text-2xl font-semibold text-white mb-4">Tech I Use</h2>
      <ul className="flex flex-wrap gap-4 text-sm text-gray-300">
        {[
          "React",
          "TypeScript",
          "Tailwind CSS",
          "Node.js",
          "Express",
          "MongoDB",
          "GraphQL",
          "Docker",
          "Git",
          "Vercel",
        ].map((tech) => (
          <li key={tech} className="bg-gray-700 px-3 py-1 rounded-md">
            {" "}
            {tech}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AboutPage;

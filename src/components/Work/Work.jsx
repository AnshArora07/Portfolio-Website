import React from "react";
import { projects } from "../../constants";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import Tilt from "react-parallax-tilt";

const Work = () => {
  return (
    <section
      id="work"
      className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">PROJECTS</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          Following projects showcases my skills and experience through
          real-world examples of my work.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <Tilt
            key={project.id}
            tiltMaxAngleX={10}
            tiltMaxAngleY={10}
            scale={1.05}
            transitionSpeed={1000}
            className="bg-gray-900 rounded-2xl p-5 border border-gray-700 shadow-lg hover:shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="mt-5">
                <h3 className="text-white font-bold text-2xl">{project.title}</h3>
                <p className="mt-2 text-gray-400 text-[14px] leading-relaxed line-clamp-4">
                  {project.description}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <p
                    key={tag}
                    className="text-[14px] text-[#8245ec] font-semibold"
                  >
                    #{tag}
                  </p>
                ))}
              </div>
            </div>

            <div className="mt-5 flex gap-4">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black w-10 h-10 rounded-full flex justify-center items-center cursor-pointer hover:bg-gray-800 transition"
              >
                <FaGithub className="text-white w-1/2 h-1/2" />
              </a>
              <a
                href={project.webapp}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black w-10 h-10 rounded-full flex justify-center items-center cursor-pointer hover:bg-gray-800 transition"
              >
                <FaExternalLinkAlt className="text-white w-1/2 h-1/2" />
              </a>
            </div>
          </Tilt>
        ))}
      </div>
    </section>
  );
};

export default Work;

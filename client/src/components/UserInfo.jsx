import { useState } from "react";
import ChipInput from "./ChipInput";
import { useDispatch } from "react-redux";
import Project from "./Project";
import { createPortfolio } from "../api/portfolio";
import { setPortfolio } from "../state/slices/portfolioSlice";
import { useNavigate } from "react-router-dom";

const UserInfo = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const labelClass = "label";
  const textFieldClass = "text-field";
  const sectionsClass =
    "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-3";

  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    email: "",
    yearsExperience: "",
    designation: "",
    about: "",
    socials: {
      github: "",
      linkedin: "",
      twitter: "",
    },
    skills: [],
    projects: [{ title: "", link: "", thumbnail: null, technologies: [] }],
    // reviews: [], // Add if needed
  });
  // Update a specific project field
  const updateProject = (index, updatedProject) => {
    const newProjects = [...formState.projects];
    newProjects[index] = updatedProject;
    setFormState({ ...formState, projects: newProjects });
  };

  // Add a new project
  const addProject = () => {
    setFormState({
      ...formState,
      projects: [
        ...formState.projects,
        { title: "", link: "", thumbnail: null, technologies: [] },
      ],
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const payload = new FormData();

    for (const [key, value] of formData.entries()) {
      payload.append(key, value);
    }

    // Handle projects from state (exclude from form)
    payload.append(
      "projects",
      JSON.stringify(
        formState.projects.map((proj) => ({
          title: proj.title,
          link: proj.link,
          technologies: proj.technologies,
        }))
      )
    );

    // Append thumbnails from state
    formState.projects.forEach((proj) => {
      if (proj.thumbnail) {
        payload.append("projectThumbnails", proj.thumbnail);
      }
    });
    const response = await createPortfolio(payload);
    // Store the whole portfolio object in Redux
    console.log(response);

    dispatch(setPortfolio(response.portfolio));
    navigate(`/${response?.portfolio?.slug}`, { replace: true });
  };

  return (
    <div className="container mx-auto p-6 border-2 rounded-lg mt-5 border-zinc-500/30 max-w-4xl">
      <form onSubmit={handleSubmit}>
        <h2 className="text-2xl font-bold mb-3">Personal Information</h2>
        <div className={sectionsClass}>
          {/* First Name */}
          <div>
            <label htmlFor="firstName" className={labelClass}>
              First Name
            </label>
            <input
              type="text"
              name="firstName"
              id="firstName"
              placeholder="John"
              className={textFieldClass}
            />
          </div>

          {/* Last Name */}
          <div>
            <label htmlFor="lastName" className={labelClass}>
              Last Name
            </label>
            <input
              type="text"
              name="lastName"
              id="lastName"
              placeholder="Doe"
              className={textFieldClass}
            />
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className={labelClass}>
              Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="john.doe@example.com"
              className={textFieldClass}
            />
          </div>

          {/* Experience */}
          <div>
            <label htmlFor="yearsExperience" className={labelClass}>
              Experience(In years)
            </label>
            <input
              type="number"
              name="yearsExperience"
              id="yearsExperience"
              placeholder="4"
              className={textFieldClass}
            />
          </div>

          {/* Designation */}
          <div>
            <label htmlFor="designation" className={labelClass}>
              Designation
            </label>
            <input
              type="text"
              name="designation"
              id="designation"
              placeholder="Software Engineer"
              className={textFieldClass}
            />
          </div>

          <div className="md:col-span-3">
            <label htmlFor="about" className={labelClass}>
              About
            </label>
            <textarea
              name="about"
              id="about"
              rows="3"
              placeholder="Describe yourself..."
              className={textFieldClass}
            />
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-3">Socials</h2>
        <div className={sectionsClass}>
          {/* Github */}
          <div>
            <label htmlFor="socials.github" className={labelClass}>
              Github
            </label>
            <input
              type="text"
              name="socials.github"
              id="socials.github"
              placeholder="https://github.com/John-Doe"
              className={textFieldClass}
            />
          </div>

          {/* LinkedIN */}
          <div>
            <label htmlFor="socials.linkedin" className={labelClass}>
              LinkedIn
            </label>
            <input
              type="text"
              name="socials.linkedin"
              id="socials.linkedin"
              placeholder="https://linkedin.com/John-Doe"
              className={textFieldClass}
            />
          </div>

          {/* Twitter X */}
          <div>
            <label htmlFor="socials.twitter" className={labelClass}>
              Twitter
            </label>
            <input
              type="text"
              name="socials.twitter"
              id="socials.twitter"
              placeholder="https://twitter.com/John-Doe"
              className={textFieldClass}
            />
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-3">Skills</h2>
        <div className={sectionsClass}>
          {/* Skills */}
          <div className="md:col-span-3">
            <ChipInput
              placeholder="Press Enter to add skill"
              textFieldClass={textFieldClass}
            />
          </div>
        </div>
        {/* Projects */}
        <h2 className="text-2xl font-bold">Projects</h2>
        <div>
          <div className="pt-3">
            {formState.projects.map((project, index) => (
              <Project
                key={index}
                index={index}
                project={project}
                updateProject={updateProject}
                labelClass={labelClass}
                textFieldClass={textFieldClass}
              />
            ))}
            <button
              type="button"
              onClick={addProject}
              className="w-[20%] btn-primary text-white font-semibold py-2 px-6 rounded-lg"
            >
              Add Project
            </button>
          </div>
        </div>
        {/* Submit Button */}
        <div className="text-center mt-4">
          <button
            type="submit"
            className="w-[40%] btn-primary text-white font-semibold py-2 px-6 rounded-lg"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserInfo;

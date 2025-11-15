import ChipInput from './ChipInput'; // Assuming ChipInput is your skills chip component (reusable)

const Project = ({ index, project, updateProject, labelClass, textFieldClass }) => {
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    console.log(name, value);
    
    updateProject(index, { ...project, [name]: value });
  };

  const handleThumbnailChange = (e) => {
    const file = e.target.files[0];
    updateProject(index, { ...project, thumbnail: file });
  };

  return (
    <div className="mb-2 p-2 border-b-2 border-gray-700 rounded-md">
      <h3 className="text-lg font-semibold mb-2">Project {index + 1}</h3>
      <div className="mb-3">
        <label className={labelClass}>Title</label>
        <input
          type="text"
          name="title"
          value={project.title || ''}
          onChange={handleInputChange}
          className={textFieldClass}
          placeholder="Project Title"
        />
      </div>
      <div className="mb-3">
        <label className={labelClass}>Project Link</label>
        <input
          type="url"
          name="link"
          value={project.link || ''}
          onChange={handleInputChange}
          className={textFieldClass}
          placeholder="https://example.com"
        />
      </div>
      <div className="mb-3">
        <label className={labelClass}>Thumbnail</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleThumbnailChange}
          className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
        />
      </div>
      <div className="mb-3">
        <label className={labelClass}>Technologies Used</label>
        <ChipInput
          textFieldClass={textFieldClass}
          placeholder="Press Enter to add technology"
          chips={project.technologies || []}
          setChips={(techs) => updateProject(index, { ...project, technologies: techs })}
        />
      </div>
    </div>
  );
};

export default Project;
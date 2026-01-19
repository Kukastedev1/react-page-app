function ProjectCard({ project }) {
  return (
    <div className="bg-white shadow-md rounded-md overflow-hidden hover:shadow-lg transition-shadow">
      {project.imageURL && (
        <img
          src={project.imageURL}
          alt={project.title}
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2">{project.title}</h3>
        <p className="text-gray-600">{project.description}</p>
      </div>
    </div>
  );
}

export default ProjectCard;

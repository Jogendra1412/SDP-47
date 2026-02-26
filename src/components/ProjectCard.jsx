import { useNavigate } from "react-router-dom";

function ProjectCard({ project }) {
  const navigate = useNavigate();

  return (
    <div className="card">
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <button
        className="btn"
        onClick={() => navigate(`/project/${project.id}`)}
      >
        View Project
      </button>
    </div>
  );
}

export default ProjectCard;
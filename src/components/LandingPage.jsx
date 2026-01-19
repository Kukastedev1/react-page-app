import SearchBar from "./SearchBar";
import ProjectForm from "./Project/ProjectForm";
import ProjectList from "./Project/ProjectList";

function LandingPage({ projects, addProject, searchQuery, setSearchQuery }) {
  return (
    <div>
      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <ProjectForm addProject={addProject} />
      <ProjectList projects={projects} />
    </div>
  );
}

export default LandingPage;

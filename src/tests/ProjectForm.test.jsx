import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProjectForm from "../components/Project/ProjectForm";

describe("ProjectForm", () => {
  test("renders form inputs", () => {
    render(<ProjectForm addProject={() => {}} />);
    expect(screen.getByPlaceholderText(/Project Title/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Project Description/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Add Project/i })).toBeInTheDocument();
  });

  test("calls addProject on form submission", async () => {
    const addProjectMock = vi.fn();
    render(<ProjectForm addProject={addProjectMock} />);

    await userEvent.type(screen.getByPlaceholderText(/Project Title/i), "My Project");
    await userEvent.type(screen.getByPlaceholderText(/Project Description/i), "Project description");

    await userEvent.click(screen.getByRole("button", { name: /Add Project/i }));

    expect(addProjectMock).toHaveBeenCalledTimes(1);
    expect(addProjectMock).toHaveBeenCalledWith(
      expect.objectContaining({
        title: "My Project",
        description: "Project description",
      })
    );
  });
});

import { render, screen } from '@testing-library/react';
import ProjectList from '../components/Project/ProjectList';

const projects = [
  { id: 1, title: 'Project 1', description: 'Desc 1', imageURL: '' },
  { id: 2, title: 'Project 2', description: 'Desc 2', imageURL: '' },
];

test('renders a list of projects', () => {
  render(<ProjectList projects={projects} />);

  expect(screen.getByText('Project 1')).toBeInTheDocument();
  expect(screen.getByText('Project 2')).toBeInTheDocument();
});

test('renders "No projects found" when empty', () => {
  render(<ProjectList projects={[]} />);
  expect(screen.getByText(/No projects found/i)).toBeInTheDocument();
});

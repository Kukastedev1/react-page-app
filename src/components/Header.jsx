function Header() {
  return (
    <header className="bg-white shadow-md p-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">Creative Showcase</h1>
        <nav>
          <a href="#projects" className="mr-4 text-gray-700 hover:text-blue-500">
            Projects
          </a>
          <a href="#contact" className="text-gray-700 hover:text-blue-500">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;

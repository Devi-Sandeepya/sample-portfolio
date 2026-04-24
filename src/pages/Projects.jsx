function Projects() {
  const projects = [
    {
      title: "Project One Name",
      description: "Write 2 lines about what this project does and what problem it solves.",
      tech: "React, JavaScript, CSS",
      github: "https://github.com/Devi-Sandeepya"
    },
    {
      title: "Project Two Name",
      description: "Write 2 lines about what this project does and what problem it solves.",
      tech: "Python, HTML, CSS",
      github: "https://github.com/Devi-Sandeepya"
    }
  ];

  return (
    <div style={{ background: '#0f0f23', minHeight: '100vh', color: 'white', padding: '40px' }}>
      <h1 style={{ color: '#e94560', textAlign: 'center', marginBottom: '40px' }}>My Projects</h1>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center' }}>
        {projects.map((project, index) => (
          <div key={index} style={{ background: '#1a1a2e', padding: '25px', borderRadius: '10px', width: '300px', border: '1px solid #e94560' }}>
            <h3 style={{ color: '#e94560' }}>{project.title}</h3>
            <p style={{ color: '#a8a8b3' }}>{project.description}</p>
            <p style={{ color: '#a8a8b3' }}>🛠 {project.tech}</p>
            <a href={project.github} target="_blank" rel="noreferrer"
              style={{ color: '#e94560', textDecoration: 'none', fontWeight: 'bold' }}>
              View on GitHub →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
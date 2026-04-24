function Home() {
  return (
    <div style={{ background: '#0f0f23', minHeight: '100vh', color: 'white', padding: '40px' }}>
      
      {/* Hero Section */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <img src="https://via.devi.com/150" alt="Profile" 
          style={{ borderRadius: '50%', width: '150px', height: '150px' }} />
        <h1 style={{ color: '#e94560', fontSize: '2.5rem' }}>Your Name Here</h1>
        <p style={{ color: '#a8a8b3' }}>B.Tech CSE Student</p>
      </div>

      {/* About Me */}
      <div style={{ maxWidth: '700px', margin: '0 auto 30px' }}>
        <h2 style={{ color: '#e94560' }}>About Me</h2>
        <p>Write 2-3 lines about yourself here. Your college, what you enjoy, your goals.</p>
      </div>

      {/* Research Interests */}
      <div style={{ maxWidth: '700px', margin: '0 auto 30px' }}>
        <h2 style={{ color: '#e94560' }}>Research Interests</h2>
        <p>Web Development, Machine Learning, Data Science</p>
      </div>

      {/* Skills */}
      <div style={{ maxWidth: '700px', margin: '0 auto 30px' }}>
        <h2 style={{ color: '#e94560' }}>Skills</h2>
        <p>React, JavaScript, Python, HTML, CSS, Git</p>
      </div>

      {/* Personal Details */}
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        <h2 style={{ color: '#e94560' }}>Contact</h2>
        <p>📞 Phone: +91 XXXXXXXXXX</p>
        <p>📧 Personal Email: your@gmail.com</p>
        <p>🎓 College Email: your@college.edu.in</p>
      </div>

    </div>
  );
}

export default Home;
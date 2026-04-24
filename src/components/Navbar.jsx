import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={{ background: '#1a1a2e', padding: '15px 30px', display: 'flex', gap: '20px' }}>
      <NavLink to="/" style={({ isActive }) => ({ color: isActive ? '#e94560' : 'white', textDecoration: 'none', fontSize: '18px' })}>
        Home
      </NavLink>
      <NavLink to="/projects" style={({ isActive }) => ({ color: isActive ? '#e94560' : 'white', textDecoration: 'none', fontSize: '18px' })}>
        Projects
      </NavLink>
    </nav>
  );
}

export default Navbar;
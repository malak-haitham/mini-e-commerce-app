import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navigation = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <AppBar position="static" sx={{ backgroundColor: '#a34054' }}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
     
        <Box display="flex" alignItems="center">
          <img src="angel-l.png"  width="40" style={{ marginRight: 10 }} />
          <Typography variant="h6"  sx={{ color: '#ffffff' }}>
            Angel Store
          </Typography>
        </Box>
        <Box>
          {user ? (
            <Button color="#ffffff" onClick={handleLogout}>Logout</Button>
          ) : (
              <Button color="#ffffff" component={Link} to="/login">Login</Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navigation;

import { AppBar,Box, Toolbar, Typography, IconButton, Badge, Button, Tooltip } from '@mui/material';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import LogoutIcon from '@mui/icons-material/Logout';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

function Navbar() {
  const { user, isAdmin, logout } = useAuth();
  const { totalCount } = useCart();
  const navigate = useNavigate();

  //cart is cleared on logout so the next user does not see it
    async function handleLogout() {
    await logout();
    navigate('/');
  }

  return (
    <AppBar position="sticky">
      <Toolbar sx={{ maxWidth: 1200, width: '100%', mx: 'auto' }}>
                <Typography
          component={RouterLink}
          to="/"
          variant="h5"
          sx={{
            fontFamily: '"Playfair Display", serif',
            color: 'primary.main',
            textDecoration: 'none',
          }}
        >
          Selora
        </Typography>

        {/* empty space pushes the icons to the right */}
        <Box sx={{ flexGrow: 1 }} />

        {/*greeting is hidden on small screens*/}
        {user && (
          <Typography variant="body2" color="text.secondary" sx={{ mr: 1, display: { xs: 'none', sm: 'block' } }}>
            Hi, {user.fullName || user.email}
          </Typography>
        )}

        {isAdmin && (
          <Tooltip title="Admin panel">
            <IconButton component={RouterLink} to="/admin" color="primary">
              <AdminPanelSettingsOutlinedIcon />
            </IconButton>
          </Tooltip>
        )}

        {user && (
          <Tooltip title="My orders">
            <IconButton component={RouterLink} to="/orders" color="primary">
              <ReceiptLongOutlinedIcon />
            </IconButton>
          </Tooltip>
        )}

        <Tooltip title="Cart">
          <IconButton component={RouterLink} to="/cart" color="primary">
            <Badge badgeContent={totalCount} color="primary">
              <ShoppingBagOutlinedIcon />
            </Badge>
          </IconButton>
        </Tooltip>

        {user ? (
          <Tooltip title="Sign out">
            <IconButton onClick={handleLogout} color="primary">
              <LogoutIcon />
            </IconButton>
          </Tooltip>
        ) : (
          <Button component={RouterLink} to="/login" variant="contained" sx={{ ml: 1 }}>
            Sign in
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
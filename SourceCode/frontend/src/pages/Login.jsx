import { useState } from 'react';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { Alert, Box, Button, Card, Link, Stack, TextField, Typography } from '@mui/material';
import { useAuth } from '../context/AuthContext';
import { getFirebaseMessage } from '../utils';

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  //go back to the page the user wanted to open
  const from = location.state?.from || '/';

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(getFirebaseMessage(err.code));
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card sx={{ maxWidth: 420, mx: 'auto', mt: 4, p: 4 }}>
      <Typography variant="h5" sx={{ mb: 0.5 }}>Welcome back</Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>Sign in to continue shopping</Typography>

      <Box component="form" onSubmit={handleSubmit}>
        <Stack spacing={2}>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            fullWidth
          />
          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            fullWidth
          />
          <Button type="submit" variant="contained" size="large" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign in'}
          </Button>
        </Stack>
      </Box>

      <Typography variant="body2" sx={{ mt: 3, textAlign: 'center' }}>
        Don't have an account?{' '}
        <Link component={RouterLink} to="/register">Create one</Link>
      </Typography>
    </Card>
  );
}

export default Login;
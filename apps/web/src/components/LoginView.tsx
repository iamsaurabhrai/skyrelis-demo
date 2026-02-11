import { useState } from 'react';
import { Alert, Box, Button, Container, Paper, Snackbar, Typography } from '@mui/material';
import { useAuth0 } from '@auth0/auth0-react';

export const LoginView = () => {
  const { loginWithPopup } = useAuth0();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleLogin = async () => {
    try {
      await loginWithPopup();
    } catch {
      setErrorMessage('Login popup was blocked or failed. Please allow popups and try again.');
    }
  };

  return (
    <Container maxWidth="sm" sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}>
      <Paper elevation={2} sx={{ p: 4, width: '100%' }}>
        <Typography variant="h4" gutterBottom>
          Agentic Flow Control Plane
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          Policy-driven operations prototype for monitoring and controlling AI agent actions.
        </Typography>
        <Box display="flex" gap={2}>
          <Button variant="contained" onClick={handleLogin}>
            Login / Signup
          </Button>
        </Box>
      </Paper>
      <Snackbar open={Boolean(errorMessage)} autoHideDuration={4000} onClose={() => setErrorMessage(null)}>
        <Alert severity="error" onClose={() => setErrorMessage(null)} sx={{ width: '100%' }}>
          {errorMessage}
        </Alert>
      </Snackbar>
    </Container>
  );
};

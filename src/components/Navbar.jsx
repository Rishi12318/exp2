import { AppBar, Toolbar, Typography, Button, Stack, Container } from '@mui/material'

const navLinks = ['Features', 'Roadmap', 'Pricing']

function Navbar() {
  return (
    <AppBar position="sticky" elevation={0} sx={{ backgroundColor: 'rgba(247, 248, 245, 0.85)', backdropFilter: 'blur(10px)', borderBottom: '1px solid #d9ded6' }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: 72, justifyContent: 'space-between' }}>
          <Typography variant="h6" sx={{ color: '#1f2d1f', fontWeight: 700, letterSpacing: '0.02em' }}>
            BloomLab
          </Typography>

          <Stack direction="row" spacing={1.5} alignItems="center">
            {navLinks.map((link) => (
              <Button key={link} sx={{ color: '#304030', textTransform: 'none', fontWeight: 600 }}>
                {link}
              </Button>
            ))}
            <Button variant="contained" sx={{ textTransform: 'none', borderRadius: '999px', backgroundColor: '#2f6f4f', '&:hover': { backgroundColor: '#25583f' } }}>
              Start Free
            </Button>
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  )
}

export default Navbar

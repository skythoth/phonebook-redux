import './App.css'
import { Container, Typography, Grid, Paper, Box } from '@mui/material'
import ContactsIcon from '@mui/icons-material/Contacts'
import ContactForm from './components/ContactForm'
import ContactList from './components/ContactList'

function App() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5', py: 4 }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 4 }}>
          <ContactsIcon sx={{ fontSize: 40, color: 'primary.main' }} />
          <Typography variant="h4" fontWeight="bold">
            Phonebook
          </Typography>
        </Box>

        <Grid container spacing={3}>
          <Grid item size={{ xs: 12, md: 4 }}>
            <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
              <ContactForm />
            </Paper>
          </Grid>
          <Grid item size={{ xs: 12, md: 8 }}>
            <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
              <ContactList />
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}

export default App

import { Card, CardContent, Typography, Box } from '@mui/material'

function CardComponent({ icon, title, description }) {
  return (
    <Card elevation={0} sx={{ height: '100%', borderRadius: 4, border: '1px solid #d7ddd3', backgroundColor: '#ffffffc7' }}>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ width: 46, height: 46, borderRadius: 2.5, backgroundColor: '#dceedd', color: '#22513a', display: 'grid', placeItems: 'center', fontSize: '1.25rem', mb: 2 }}>
          {icon}
        </Box>
        <Typography variant="h6" sx={{ color: '#1f2d1f', mb: 1 }}>
          {title}
        </Typography>
        <Typography sx={{ color: '#556455' }}>{description}</Typography>
      </CardContent>
    </Card>
  )
}

export default CardComponent

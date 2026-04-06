import { useState } from 'react'
import { Typography, TextField, Button, Box, Alert } from '@mui/material'
import PersonAddIcon from '@mui/icons-material/PersonAdd'
import { useDispatch } from 'react-redux'

const ContactForm = () => {
    const [name, setName] = useState('')
    const [phoneNumber, setPhoneNumber] = useState('')
    const [error, setError] = useState(false)
    const dispatch = useDispatch()

    const addContact = (event) => {
        event.preventDefault()
        if (!name || !phoneNumber) {
            setError(true)
        } else {
            dispatch({ type: 'ADD_CONTACT', payload: { name, phoneNumber } })
            setName('')
            setPhoneNumber('')
        }
    }

    return (
        <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                <PersonAddIcon color="primary" />
                <Typography variant="h6" fontWeight="bold">
                    연락처 추가
                </Typography>
            </Box>

            <form onSubmit={addContact}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <TextField
                        label="이름"
                        variant="outlined"
                        size="small"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        fullWidth
                    />
                    <TextField
                        label="전화번호"
                        variant="outlined"
                        size="small"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        fullWidth
                    />
                    <Button
                        variant="contained"
                        type="submit"
                        size="large"
                        sx={{ textTransform: 'none', fontWeight: 'bold' }}
                    >
                        추가하기
                    </Button>
                </Box>
            </form>
            {error &&
                <Box sx={{ mt: 2 }}>
                    <Alert onClose={() => setError(false)} severity="error">이름과 전화번호를 모두 입력해주세요</Alert>
                </Box>
            }
        </Box>
    )
}

export default ContactForm

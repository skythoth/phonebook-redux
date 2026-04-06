import { useState } from 'react'
import {
    Typography, List, ListItem, ListItemAvatar, Avatar,
    ListItemText, Box, Chip, Divider
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import InputAdornment from '@mui/material/InputAdornment'
import TextField from '@mui/material/TextField'
import { useSelector } from 'react-redux'

const ContactList = () => {
    const [search, setSearch] = useState('')
    const contactList = useSelector((state) => state.contactList)

    const filteredList = contactList.filter(
        (item) => item.name.includes(search) || item.phoneNumber.includes(search)
    )

    const colors = ['#1976d2', '#388e3c', '#f57c00', '#d32f2f', '#7b1fa2', '#0097a7']
    const getColor = (name) => colors[name.charCodeAt(0) % colors.length]

    return (
        <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="h6" fontWeight="bold">
                    연락처 목록
                </Typography>
                <Chip
                    label={`총 ${contactList.length}명`}
                    size="small"
                    color="primary"
                    variant="outlined"
                />
            </Box>

            <TextField
                fullWidth
                size="small"
                placeholder="이름 또는 전화번호 검색"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                slotProps={{
                    input: {
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon />
                            </InputAdornment>
                        ),
                    },
                }}
                sx={{ mb: 1 }}
            />

            {filteredList.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 6, color: 'text.secondary' }}>
                    <Typography variant="body1">
                        {contactList.length === 0
                            ? '연락처를 추가해주세요'
                            : '검색 결과가 없습니다'}
                    </Typography>
                </Box>
            ) : (
                <List>
                    {filteredList.map((item, index) => (
                        <Box key={index}>
                            {index > 0 && <Divider variant="inset" component="li" />}
                            <ListItem sx={{ borderRadius: 1, '&:hover': { bgcolor: 'action.hover' } }}>
                                <ListItemAvatar>
                                    <Avatar sx={{ bgcolor: getColor(item.name), fontWeight: 'bold' }}>
                                        {item.name.charAt(0)}
                                    </Avatar>
                                </ListItemAvatar>
                                <ListItemText
                                    primary={item.name}
                                    secondary={item.phoneNumber}
                                    slotProps={{
                                        primary: { fontWeight: 500 },
                                        secondary: { sx: { color: 'text.secondary' } },
                                    }}
                                />
                            </ListItem>
                        </Box>
                    ))}
                </List>
            )}
        </Box>
    )
}

export default ContactList

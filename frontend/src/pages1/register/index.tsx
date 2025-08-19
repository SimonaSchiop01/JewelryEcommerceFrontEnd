import {useState} from "react"
import Select from '@mui/material/Select';


import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  FormControl,
  InputLabel,
  MenuItem,
} from '@mui/material';
import { useForm } from "./useForm";



const RegisterForm=()=>{


 const {handleChange, handleSubmit, form} = useForm()

   const formValues=[
    {label:"First name", name:"firstName", value:form.firstName},
    {label:"Last name", name:"lastName", value:form.lastName},
    {label:"Email", name:"email", type:"email", value:form.email},

   ]


  return(
    <Box
    component={Paper}
    elevation={4}
      sx={{
        mt: 8,
        mx: 'auto',
        p: 4,
        maxWidth: 480,
        borderRadius: 4,
      }}
    >

    <Typography variant="h4" component="h1" align="center" mb={3}>
      CREEAZA CONT
    </Typography>
     
    <Box component="form" onSubmit={handleSubmit} display="grid" gap={2}>
      <TextField
      label="First name"
      name="firstName"
      value={form.firstName}
      onChange={handleChange}
      fullWidth
      />

       <TextField
      label="Last name"
      name="lastName"
      value={form.lastName}
      onChange={handleChange}
      fullWidth
      />

       <TextField
      label="Email"
      name="email"
      type="email"
      value={form.email}
      onChange={handleChange}
      fullWidth
      />

       <TextField
      label="Password"
      name="password"
      type="password"
      value={form.password}
      onChange={handleChange}
      fullWidth
      />

       <TextField
      label="Confirm password"
      name="confirmPassword"
      type="password"
      value={form.confirmPassword}
      onChange={handleChange}
      fullWidth
      />

      <FormControl fullWidth>
      <InputLabel id="demo-simple-select-label">Rol</InputLabel>
      <Select
        name="userRole"
        labelId="demo-simple-select-label"
        id="demo-simple-select"
        label="Rol"
        onChange={handleChange}
      >
        <MenuItem value={"ADMIN"}>Administrator</MenuItem>
        <MenuItem value={"CUSTOMER"}>Client</MenuItem>
        <MenuItem value={"GUEST"}>Invitat</MenuItem>
      </Select>
      </FormControl>

        <Button type="submit" variant="contained" size="large" fullWidth sx={{ mt: 1 }}>
          Register
        </Button>
    </Box> 
    </Box>
  )
}

export default RegisterForm
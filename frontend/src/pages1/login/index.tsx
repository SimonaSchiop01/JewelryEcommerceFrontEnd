import {useState} from "react"
import{
  Box,
  Button,
  Paper,
  TextField,
  Typography,
} from "@mui/material"
import { useForm } from "./useForm"

const Login=()=>{
  const {handleChange, handleSubmit, form} = useForm()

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
      }}>

      <Typography variant="h4" component="h1" align="center" mb={3}>
         INTRA IN CONT
      </Typography>

       <Box component="form" onSubmit={handleSubmit} display="grid" gap={2}>
           <TextField
               label="Email"
               name="email"
               type="email"
               value={form.email}
               onChange={handleChange}
               fullWidth
               required
            />

           <TextField
               label="Parola"
               name="password"
               type="password"
               value={form.password}
               onChange={handleChange}
               fullWidth
               required
           />

           <Button
               type="submit"
               variant="contained"
               fullWidth
               sx={{mt:2}}
           >
               Conecteaza-te
           </Button>
       </Box>
    </Box>
  )
}

export default Login
import { useState } from "react"
import type { RegisterFormValues } from "../register/useForm"

export const useForm=()=>{
    interface LoginForm {
    email:string
    password:string
  }

   const[form, setForm]=useState<LoginForm>({
    email:"",
    password:""
  })

   const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]:e.target.value
    })
  }

   const handleSubmit = (e:React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    console.log("apelare handleSubmit")

    let register:string | null = localStorage.getItem("register")
    if(register!==null && register!==undefined){
       let convertedDocuments:RegisterFormValues[] = JSON.parse(register)
       let userExists = convertedDocuments.find((doc)=>doc.email===form.email)
       if(userExists?.password === form.password){
        alert("Logare in cont")
       }else{
        alert("Date incorecte")
       }
    }
      else{
        alert("Date incorecte")
       }
    console.log("Login payload", form)     
  }
    return{handleChange, handleSubmit, form}
  }
  
  
 import {useState} from "react"
 import axios from "axios"
 
export interface RegisterFormValues{
  firstName:string,
  lastName:string,
  email:string,
  password:string,
  userRole:string
}

interface response{
  id:number,
  firstName:string,
  lastName:string,
  email:string,
  password:string,
  userRole:string,
  status:number,
  message:string
}



 export const useForm=()=>{
  const[form, setForm] = useState<RegisterFormValues>({
    firstName:"",
    lastName:"",
    email:"",
    password:"",
    confirmPassword:"",
    userRole:""
  })

const handleChange=(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>| React.ChangeEvent<HTMLInputElement> | (Event & {
    target: {
        value: unknown;
        name: string;
    };
}))=>{
  setForm({
  ...form,
    [e.target.name]:e.target.value
  })
}  

const handleSubmit = async(e:React.FormEvent<HTMLFormElement>)=>{
   e.preventDefault()
   console.log("Register payload", form)
  //  const response = await axios.post<response>("http://localhost:8080/createUser",{firstName:form.firstName, lastName:form.lastName, 
  //   email:form.email, password:form.password, userRole:form.userRole})

  const registerInfo = {firstName:form.firstName, lastName:form.lastName, 
   email:form.email, password:form.password, userRole:form.userRole}

   let accounts = localStorage.getItem("register")
   if(accounts!== null && accounts!== undefined){
    let accountsDates:RegisterFormValues[] = JSON.parse(accounts)
    accountsDates.push(registerInfo)
    console.log(accountsDates)
    localStorage.setItem("register",JSON.stringify(accountsDates))
   }else{
     let accountsDates = []
     accountsDates.push(registerInfo)
     console.log(accountsDates)
     localStorage.setItem("register",JSON.stringify(accountsDates))
   }


    alert("User creat cu succes")
   
}
  return {handleChange, handleSubmit, form}
  
 }
 
 
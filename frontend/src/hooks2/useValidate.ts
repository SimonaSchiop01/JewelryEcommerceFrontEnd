import {useState} from "react"

export const useValidate=(validate?:(text:string)=>string)=>{

    const[error, setError] = useState<string>("")

  const handleValidate = (text:string) =>{
     if(validate){
      const error = validate(text)
      if(error){
        setError(error)
      }else{
        setError("")
      }
     }
  }

  return{error,handleValidate}
}
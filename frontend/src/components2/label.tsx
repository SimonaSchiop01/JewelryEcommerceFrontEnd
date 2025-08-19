import React from 'react'
import {useState} from "react"
import { useValidate } from '../hooks2/useValidate'

type LabelProps = {
  validate?:(text:string)=>string, 
  type?:string, 
  placeholder:string, 
  label:string
}

// const Label:React.FC<{validate:(text:string)=>string, type?:string, placeholder:string, label:string}> = ({type, label, placeholder}) => {
const Label:React.FC<LabelProps> = ({validate, type, label, placeholder}) => {
  const {error, handleValidate} = useValidate(validate)

  // const[error, setError] = useState<string>()

  // const handleValidate = (text:string) =>{
  //    if(validate){
  //     const error = validate(text)
  //     if(error){
  //       setError(error)
  //     }else{
  //       setError("")
  //     }
  //    }
  // }

  return (
    <>
      <label>{label}</label>
      <input onChange={(e)=>handleValidate(e.target.value)} type={type?type:"text"} placeholder={placeholder}/>
          {error?<p>{error}</p>:""}
      
    </>
  )
}

export default Label
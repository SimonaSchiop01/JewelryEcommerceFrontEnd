import React from 'react'
import Label from '../../components2/label'
import { useLabel } from '../../hooks2/useLabel'

const Register = () => {

  //  type LabelModel = {
  //   label:string,
  //   placeholder:string,
  //   type?:string
  // }

  // const labels:LabelModel[]=[
  //   {type:"email", placeholder:"Enter email", label:"Email"},
  //   {placeholder:"Enter username", label:"Username"},
  //   {type:"password", placeholder:"Enter password", label:"Password"},
  //   {type:"password", placeholder:"Enter password again", label:"Re-enter password"},
  // ]

  const labels=useLabel()

  return (
    <form>
     {/* <Label type="password" placeholder="Enter email" label="Email"/>
     <Label placeholder="Enter username" label="Username"/>
     <Label type="password" placeholder="Enter password" label="Password"/>
     <Label type="password" placeholder="Re enter password" label="Password"/> */}
     {labels.map((label, index)=>
     <Label key={index} validate={label.validate} type={label?.type} placeholder={label.placeholder} label={label.label}/>
    )}
    </form>
  )
}

export default Register 
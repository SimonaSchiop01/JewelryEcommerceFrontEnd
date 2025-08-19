export const useLabel=()=>{

   type LabelModel = {
    label:string,
    placeholder:string,
    type?:string,
    validate?:(text:string)=>string
  }

  const labels:LabelModel[]=[
    {type:"email", validate:(text:string)=>{if(!text.includes("@")){return"Email invalid"}else{return""}}, placeholder:"Enter email", label:"Email"},
    {validate:(text:string)=>{if(text.length<=0){return"Campul nu trebuie sa fie gol"}else{return""}}, placeholder:"Enter username", label:"Username"},
    {validate:(text:string)=>{if(text.length<=0){return"Campul nu trebuie sa fie gol"}else{return""}}, type:"password", placeholder:"Enter password", label:"Password"},
    {validate:(text:string)=>{if(text.length<6){return"Parola trebuie sa fie aiba minim 6 caractere"}else{return""}}, type:"password", placeholder:"Enter password again", label:"Re-enter password"},
  ]
  return
    {labels}
}
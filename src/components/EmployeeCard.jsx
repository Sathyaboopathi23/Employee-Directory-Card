import React from 'react'

const EmployeeCard = ({name,title,email,imageUrl}) => {
  return (
    <div style={{border:"1px solid lightgray",padding:"20px"}}>
       <img src={imageUrl} alt={name} style={{width:"100px"}} />
       <h3>{name}</h3>
       <p>{title}</p>
       <a href={`mailto:${email}`}>{email}</a>
    </div>
  )
}

export default EmployeeCard
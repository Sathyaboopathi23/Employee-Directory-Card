import React from 'react'
import EmployeeCard from './EmployeeCard'

const Directory = ({employees}) => {
  return (
    <div style={{display:"flex", gap:"20px",margin:"25px 50px"}}>{employees.map(emp=>(
        <EmployeeCard 
        key={emp.id}
        name={emp.name}
        title={emp.title}
        email={emp.email}
        imageUrl={emp.profileImageUrl}
        />
    ))}</div>
  )
}

export default Directory
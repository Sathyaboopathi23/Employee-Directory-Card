import React from 'react'
import Directory from './components/Directory';

const App = () => {
       const employees = [
            {
              id: 1,
              name: "Sathya",
              title: "Software Engineer",
              email: "sathya@example.com",
              profileImageUrl: "/images/female.jpeg"
            },
            {
              id: 2,
              name: "Pavithra",
              title: "UI/UX Designer",
              email: "pavithra@example.com",
              profileImageUrl: "/images/female.jpeg"
            },
            {
              id: 3,
              name: "Boopathi",
              title: "Technical Manager",
              email: "boopathi@example.com",
              profileImageUrl: "/images/male.jpg"
            }
  ];
  return (
    <div>
      <h1 style={{textAlign:"center"}}>Employee Directory</h1>
      <Directory employees={employees}/>
    </div>
  )
}

export default App
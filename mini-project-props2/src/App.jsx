import React from 'react'
import Card2 from './Components/Card2'

const heroProfiles = [
  {
    name: "Wade Wilson",
    pay: "$55/hr",
    img:"https://imgs.search.brave.com/DuUs-hENZr_CO8NSSS61-SEBsAQwTT7eEfidjec2TPI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzMyL2Ji/Lzk5LzMyYmI5OWNj/MDlmYWRkNWY3NGU2/MjViMGM2ZjQ3NTNh/LmpwZw",
    post: "UI/UX Designer",
    skills: ["UI", "UX", "Photoshop", "+4"],
    description: "Creative designer with 5+ years of experience crafting user-friendly interfaces."
  },
  {
    name: "Tony Stark",
    pay: "$120/hr",
    img:"https://imgs.search.brave.com/hT785uoQwY_ipEMlV7tKxoXZ5vM2wR-MxcLsdngsQGI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMucGV4ZWxzLmNv/bS9waG90b3MvMTE4/NzYxODgvcGV4ZWxz/LXBob3RvLTExODc2/MTg4LmpwZWc_YXV0/bz1jb21wcmVzcyZj/cz10aW55c3JnYiZk/cHI9MSZ3PTUwMA",
    post: "Product Designer",
    skills: ["UI", "UX", "Prototyping", "+4" ],
    description: "Innovative designer experienced in building futuristic and scalable products."
  },
  {
    name: "Bruce Wayne",
    pay: "$95/hr",
    img:"https://imgs.search.brave.com/zYh7lrrppOEOR7PRsmlNmCiLuHrn9cHvzc0NteFqk5Q/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXQuY29t/L3cvZnVsbC9lLzEv/MC80NzExODAtMzg0/MHgyMTYwLWRlc2t0/b3AtNGstYnJ1Y2Ut/d2F5bmUtYmFja2dy/b3VuZC5qcGc",
    post: "Frontend Developer",
    skills: ["HTML", "CSS", "JavaScript","+4"],
    description: "Detail-oriented developer with strong focus on performance and accessibility."
  },
];




const App = () => {
  return (

      <div className="parent">
      {heroProfiles.map(function(elem){
        return<Card2 name={elem.name} pay={elem.pay} img={elem.img} description={elem.description} skills={elem.skills} post={elem.post}/>
      })}

      </div>
    
  )
}

export default App


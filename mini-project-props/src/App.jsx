import React from 'react'
import Card from './Components/Card'


const jobOpenings = [
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    companyName: "Amazon",
    datePosted: "5 days ago",
    post: "Senior UI/UX Designer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    pay: "$120/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    companyName: "Google",
    datePosted: "3 days ago",
    post: "Frontend Engineer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    pay: "$140/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    companyName: "Microsoft",
    datePosted: "7 days ago",
    post: "Software  Engineer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    pay: "$130/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
    companyName: "Apple",
    datePosted: "2 days ago",
    post: "iOS App Developer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    pay: "$150/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
    companyName: "Netflix",
    datePosted: "6 days ago",
    post: "Product Designer",
    tag1: "Part-Time",
    tag2: "Senior Level",
    pay: "$160/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/QpQQaUkD0bIAekvPR1Y9cIRFHxNbH1rwZlIsi2kz2D4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNTUv/MjEwLzg5MC9zbWFs/bC9tZXRhLWxvZ28t/c3F1YXJlLXJvdW5k/ZWQtbWV0YS1sb2dv/LW1ldGEtbG9nby1m/cmVlLWRvd25sb2Fk/LWZyZWUtcG5nLnBu/Zw",
    companyName: "Meta",
    datePosted: "4 days ago",
    post: "React Developer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    pay: "$135/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
    companyName: "IBM",
    datePosted: "8 days ago",
    post: "Backend Engineer",
    tag1: "Full-Time",
    tag2: "Jr Level",
    pay: "$90/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/hDK8_XO9ZEmXh_0q6uV5BEevnZk8R5naUQkpn53kDD4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9sb2dv/ZGl4LmNvbS9sb2dv/LzM1NDE4OC5qcGc",
    companyName: "Oracle",
    datePosted: "5 days ago",
    post: "Cloud Engineer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    pay: "$145/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/qnwYFd0_y7-3NqFxLGBc_1MldDA4ayR-Tht7WxwcSOo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/cGl4YWJheS5jb20v/cGhvdG8vMjAxMi8w/NC8wMi8xNi81NS9h/ZG9iZS0yNDk0M182/NDAucG5n",
    companyName: "Adobe",
    datePosted: "1 day ago",
    post: "UX Researcher",
    tag1: "Part-Time",
    tag2: "Senior Level",
    pay: "$110/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/xRXi0b9VNxYFThv8kVZgQ-IWeoWeXdAuR7kwvbw4KjI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJzLmNvbS9p/bWFnZXMvaGQvc2Fs/ZXNmb3JjZS14ODho/aDMxNm83NGRycXhz/LmpwZw",
    companyName: "Salesforce",
    datePosted: "9 days ago",
    post: "Platform Engineer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    pay: "$125/hr",
    location: "Mumbai, India"
  },
  {
  brandLogo: "https://imgs.search.brave.com/1zquyfJ0W23eyWgQATw-b62cImtSyKhPcGNPX8t0GQ8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2IyLzE2/LzJlL2IyMTYyZTMz/NWVhMGRjMTAxYzBk/ZWZjMjg4YjVhYzY3/LmpwZw",
  companyName: "Tesla",
  datePosted: "2 days ago",
  post: "Engineer Autopilot UI",
  tag1: "Full-Time",
  tag2: "Senior Level",
  pay: "$155/hr",
  location: "Mumbai, India"
},
{
  brandLogo: "https://imgs.search.brave.com/_k1r4Cg3nMgjDy9gSkgG9mVjRnua08pyp-uS_Oz8f3U/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9sb2dv/dHlwLnVzL2ZpbGUv/aW50ZWwtb2xkLnN2/Zw",
  companyName: "Intel",
  datePosted: "6 days ago",
  post: "System Engineer",
  tag1: "Full-Time",
  tag2: "Junor Level",
  pay: "$95/hr",
  location: "Mumbai, India"
}

];
console.log(jobOpenings)



const App = () => {
  return (
    <div className='parent'>
    {jobOpenings.map(function(elem){
      return <Card company={elem.companyName} date={elem.datePosted} img={elem.brandLogo} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location}/>
    })}
    </div>
  )
}

export default App

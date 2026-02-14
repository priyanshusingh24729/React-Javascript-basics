import Section1 from "./Components/Section1/Section1"
import Section2 from "./Components/Section2/Section2"
const user =[
  {
    img:'https://plus.unsplash.com/premium_photo-1731355866971-42046925bb95?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8d29ya2luZyUyMHByb2Zlc3Npb25hbHN8ZW58MHx8MHx8fDA%3D',
    intro:'Lorem ipsum dolor sit amet consectetur adipisicing elit. A, doloribus,guiioihhog,jjjo?',
    tag:'UnderBank',
    number:'1'

  },
  {
    img:'https://plus.unsplash.com/premium_photo-1663011108304-0215dfabeabf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjJ8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWxzfGVufDB8fDB8fHww',
    intro:'Lorem jdas nd ajsadijd d jajsdj ddjajdi ajdiwa dadi asjidjiasd jda jidsi sdj ajid jissj djadjaoasd jd.',
    tag:'Satisfied ',
    number:'2'


  },
  {
    img:'https://plus.unsplash.com/premium_photo-1661717805091-5821cc62004a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzN8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWxzJTIwd29tZW58ZW58MHx8MHx8fDA%3D',
    intro:'Lorem jsja dslsd ddaw kld lfffnknna dnaldnkl askn kdk knd ksal  mkns amsaklmmasmlsd mak kk ladm k.',
    tag:'UnderServed',
    number:'3'

  },
  {
    img:'https://plus.unsplash.com/premium_photo-1661572803786-ebb453955eff?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjB8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWxzJTIwd29tZW58ZW58MHx8MHx8fDA%3D',
    intro:'Lorem jsja dslsd ddaw kld lfffnknna dnaldnkl askn kdk knd ksal  mkns amsaklmmasmlsd mak kk ladm k.',
    tag:'UnderServed',
    number:'4'

  }

]

const App = () => {
  return (
      <div >
        <Section1 user={user}/>
        <Section2/>
      </div>
  )
}

export default App
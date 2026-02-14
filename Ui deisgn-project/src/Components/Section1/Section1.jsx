import Header from "./Header"
import Page1Content from "./Page1Content"


const Section1 = (props) => {
  return (
    <div className='h-screen w-full'  >
        <Header/>
        <Page1Content user={props.user}/>
    
    </div>
  )
}

export default Section1

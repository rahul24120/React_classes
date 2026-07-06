
import './App.css'

// import First , {First1 , First2, StateComponent} from './class1/first'

import Second ,{ UseEffect , FormhandlingManual, FormHAndlingPackage , } from './class2/Second'
function App() {
  let name = "Sanjay"
  let city = "prayagraj"

  let skills = ["Python" ,"React" ,"Node" ,"cpp"]
  return (
    <>
      {/* <First/>
      <First1/>
      <First2/> */}
      {/* <First/> */}

      {/* <StateComponent/> */}

      {/* to transfer data from app(Parent) to second(component) ->>>>Props */}
      {/* <Second name={name} city={city} skills = {skills}/> */}
      {/* <UseEffect/> */}

      {/* <FormhandlingManual/> */}
      <FormHAndlingPackage/>
    </>
  )
}
export default App

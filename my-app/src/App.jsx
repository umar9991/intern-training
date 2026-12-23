import StudentCard from './components/StudentCard';
import Counter from './components/Counter';
import MultipleCounter from './components/MultipleCounter';
import UseStateWithString from './components/UseStateWithString';
import StateWithBoolean from './components/StateWithBoolean';
function App() {
  return ( <>
  
  
   <StudentCard name="John" age="20" city="New York"  />
   <StudentCard name="Jane" age="21" city="Los Angeles" />
   <StudentCard name="Jim" age="22" city="Chicago" /> 
   <Counter />
   <MultipleCounter />
   <UseStateWithString />
   <StateWithBoolean />

   </>

  )
}

export default App
//props = read-only properties that are shared between components.
//A parent component can send data to a child component
//<Component key=value/>

import Student from "./Student.jsx"
function App() {
  return (
    <>
      <Student name="SpongeBob" age={50} isStudent={true} />
      <Student name="Patrick" age={42} isStudent={false} />
      <Student name="Suku" age={40} isStudent={false} />
      <Student name="Alphin" age={20} isStudent={true}></Student>
      <Student name="Larry" />
    </>
  );


}

export default App

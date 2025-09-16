import Counter from './counter'
import Batsman from './batesman'
import './App.css'

function App() {
  function handelClick(){
    alert('I m clicked')
  }
  const handelClick2 = () => {
    alert('Call Me')
  }
  const handelClick3=(num) =>{
    const newNum = num + 5;
    alert(newNum);
  }

  return (
    <>
      <h1>Vite + React</h1>
      <Counter></Counter>
      <Batsman></Batsman>
    <button onClick={handelClick}>Call Me</button>
    <button onClick={handelClick2}>Call Me 2</button>
    <button onClick={()=>handelClick3(10)}>Call Me 3</button>
    </>
  )
}

export default App

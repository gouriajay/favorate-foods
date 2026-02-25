import react from 'react';
import './App.css';

function App() {
  let favfoods=["Biriyani","Mandi","Ice cream","Shawarma"]
  let message=["Select a food that you love"]
  return (
    <div>
    
      <button onClick={() => {  console.log("I love " + favfoods[0]); }}> Click Me</button>

      <p>{message}</p>

    </div>
  );
}

export default App;

import List from "./list.jsx";

function App() {
  const fruits = ["apple", "mango", "guvava", "watermelon", "banana"];

  const events = (e) => (e.target.innerText = "Don't click me");

  return (
    <>
      {<List categories="Fruit" items={fruits} />}
      <button className="btn" onClick={(e) => events(e)}>
        Click Me!
      </button>
    </>
  );
}

export default App;


function HelloWorld() {
  return <h2>Hello World!</h2>;
}

function App() {
  const name = "Granth";
  const age = 20;

  return (
    <div>
      <HelloWorld />

      <h1>Welcome, {name}!</h1>
      <p>Your age is {age}.</p>
      <p>Next year, you will be {age + 1}.</p>

      <p>2 + 3 = {2 + 3}</p>
    </div>
  );
}

export default App;

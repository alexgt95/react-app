import Likle from "./components/Like";

function App() {
  return (
    <div>
      <Likle onClick={() => console.log("Like clicked!")} />
    </div>
  );
}

export default App;
import ExpandableText from "./components/ExpandableText";

function App() {
  return (
    <div>
      <ExpandableText maxChars={20}>
        Este es un texto largo de prueba para verificar que el componente ExpandableText funciona correctamente al expandir y contraer.
      </ExpandableText>
      <ExpandableText>
        Hello
      </ExpandableText>
    </div>
  );
}

export default App;
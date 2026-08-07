
import { useState } from "react";
import Alert from "./components/Alert";
import Button from "./components/Button";

function App() {
  const [alertVisible, setAlertVisibility] = useState(false);

  return (
    <>
      <Button color="primary" onClick={() => setAlertVisibility(true)}>
        Click Me
      </Button>
      {alertVisible && (
        <Alert onClose={() => setAlertVisibility(false)}>
          My alert
        </Alert>
      )}
    </>
  );
}

export default App;

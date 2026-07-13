import { useEffect } from "react";

function App() {
  useEffect(() => {
    fetch("/api/courses")
      .then((res) => res.json())
      .then((data) => console.log(data));
  }, []);

  return <></>;
}

export default App;

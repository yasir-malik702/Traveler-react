import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<h1>Aboutt</h1>} />
    </Routes>
  );
}

export default App;

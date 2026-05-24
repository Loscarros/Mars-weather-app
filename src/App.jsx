import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AddCity from "./components/AddCity";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/input" element={<AddCity />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
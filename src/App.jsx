import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import LandPage from "./components/LandPage";
import Home from "./components/home";
import Projects from "./components/Projects";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandPage />} />
        <Route path="/home" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/about" element={<Home />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

import { Routes, Route } from "react-router-dom";
import EnhancedHome from "./enhanced-home";
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<EnhancedHome />} />
    </Routes>
  );
}

export default App;

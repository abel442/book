import { BrowserRouter, Routes, Route } from "react-router-dom";
import Add from "./Add";
import Books from "./Books";
import Update from "./Update";
import "./style.css";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Books />} />
        <Route path="/Add" element={<Add />} />
        <Route path="/Update/: id" element={<Update />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
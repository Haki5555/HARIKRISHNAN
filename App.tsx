import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import FormPage from "./FormPage";
import ListPage from "./ListPage";
import { UserProvider } from "./UserContext";

function App() {
  return (
    <UserProvider>
      <BrowserRouter>

        <nav>
          <Link to="/">Form</Link> | 
          <Link to="/list">List</Link>
        </nav>

        <Routes>
          <Route path="/" element={<FormPage />} />
          <Route path="/list" element={<ListPage />} />
        </Routes>

      </BrowserRouter>
    </UserProvider>
  );
}

export default App;
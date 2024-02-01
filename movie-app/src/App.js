import LoginForm from "./components/LoginForm/LoginForm";
import SignUpForm from "./components/LoginForm/SignUpForm";
import { BrowserRouter, Route, Routes } from "react-router-dom";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" Component={SignUpForm} />
        <Route path="/Login" Component={LoginForm} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

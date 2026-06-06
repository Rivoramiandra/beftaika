import { BrowserRouter, Routes, Route } from "react-router-dom";

function Home() {
  return <h1>Accueil Portfolio</h1>;
}

function Login() {
  return <h1>Login Admin</h1>;
}

function Dashboard() {
  return <h1>Dashboard Admin</h1>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
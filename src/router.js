import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login/Login";
import Cadastrar from "./pages/Cadastrar";
import Home from "./pages/Home/Index";

export default function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/cadastrar" element={<Cadastrar />} />
                <Route path="/Home" element = {<Home/>}/>
            </Routes>
        </BrowserRouter>
    );
}


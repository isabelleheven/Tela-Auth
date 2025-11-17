import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../services/firebase";
import historia from "../../imagens/historia-avb.jpg";
import logo from "../../imagens/logo.png";
import "../../App.css";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();

    try {
      await signInWithEmailAndPassword(auth, email, senha);
      alert("Login realizado!");
      navigate("/home");
    } catch (error) {
      alert("Erro ao logar: " + error.message);
    }
  }

  return (
    <div className="container">
        <img src={historia} className="bgAvb"></img>
        <div className="div-1">
            <img src={logo} className="logo" />
            <h1>FAÇA LOGIN</h1>
            <h2>ACOMPANHE NOVIDADES, NOTÍCIAS E OPORTUNIDADES DA AVB</h2>
      </div>
        
      <form className="login" onSubmit={handleLogin}>
        <h1>Login</h1>

        <input
          type="email"
          placeholder="Seu email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Sua senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />

        <button type="submit">Entrar</button>

        <p className="link-cadastro">
          Não tem conta? <Link to="/cadastrar">Cadastre-se</Link>
        </p>
      </form>
    </div>
  );
}

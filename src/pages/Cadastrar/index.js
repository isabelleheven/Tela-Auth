import { useState } from "react";
import { useCreateUserWithEmailAndPassword } from "react-firebase-hooks/auth";
import { auth } from "../../services/firebase";
import { useNavigate } from "react-router-dom";

import historia from "../../imagens/historia-avb.jpg";
import logo from "../../imagens/logo.png";

export default function Cadastrar() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [
    createUserWithEmailAndPassword,
    user,
    loading,
    error
  ] = useCreateUserWithEmailAndPassword(auth);

  const navigate = useNavigate();

  async function handleSignUp(e) {
    e.preventDefault();

    await createUserWithEmailAndPassword(email, password);
  }


  if (user) {
    navigate("/");
  }

  return (
    <div className="container">
      <img src={historia} className="bgAvb" />

      <div className="div-1">
        <img src={logo} className="logo" />
        <h1>CADASTRE-SE</h1>
        <h2>ACOMPANHE NOVIDADES, NOTÍCIAS E OPORTUNIDADES DA AVB</h2>
      </div>

      <form className="login" onSubmit={handleSignUp}>
        <h1>Cadastrar</h1>

        <input
          type="email"
          placeholder="Seu email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Sua senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p style={{ color: 'red' }}>Erro: {error.message}</p>}
        {loading && <p>Carregando...</p>}

        <button type="submit">Cadastrar</button>
      </form>
    </div>
  );
}


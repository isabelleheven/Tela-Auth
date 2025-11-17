import { useState } from "react";
import { Link } from "react-router-dom";

import logo from "../../imagens/logo.png";
import historia from "../../imagens/historia-avb.jpg";
import "../../App.css";


function Home() {
  

  return (
    <div className="container">
      <img src={historia} className="bgAvb" />

      <div className="div-1">
        <img src={logo} className="logo" />
        <h2>Cadastrado com sucesso</h2>
        <h2>ACOMPANHE NOVIDADES, NOTÍCIAS E OPORTUNIDADES DA AVB</h2>
      </div>

      
    </div>
  );
}

export default Home;

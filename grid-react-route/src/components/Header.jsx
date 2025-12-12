import React from "react";

const Header = () => {
  return (
    <header className="header">
      <div className="header-left">
        <div className="search-bar">
          <i className="fa fa-search"></i>
          <input type="text" placeholder="Buscar..." />
        </div>
        <div className="user-greeting">
          <img src="./imagens/avatar.png" alt="Avatar do usuário" className="avatarlog" />
          <span className="username">
            Olá, <br /> <b>Morgan Oakley (@morgan)</b>
          </span>
        </div>
      </div>
      <div className="header-right">
        <div className="user-alert">
          <img src="./imagens/alerta.png" alt="Alerta" className="alerta" />
          <img src="./imagens/avatar.png" alt="Avatar do usuário" className="avatar" />
          <span className="username">Morgan Oakley</span>
        </div>
        <div className="header-buttons">
          <button className="action-btn">New</button>
          <button className="action-btn">Upload</button>
          <button className="action-btn">Share</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
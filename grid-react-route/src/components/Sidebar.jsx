import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="admin-header">
        <img src="./imagens/projeto.png" alt="projeto" className="projeto-icon" />
        <h2>Admin</h2>
      </div>

      <ul className="fa-ul">
        <li><Link to="/" end><i className="fa-li fa fa-home"></i>Home</Link></li>
        <li><Link to="/perfil"><i className="fa-li fa fa-user"></i>Perfil</Link></li>
        <li><Link to="/mensagens"><i className="fa-li fa fa-envelope"></i>Mensagens</Link></li>
        <li><Link to="/historico"><i className="fa-li fa fa-history"></i>Histórico</Link></li>
        <li><Link to="/tarefa"><i className="fa-li fa fa-tasks"></i>Tarefa</Link></li>
        <li><Link to="/comunidade"><i className="fa-li fa fa-users"></i>Comunidade</Link></li>
      </ul>

      <div className="menu-extra">
        <ul className="fa-ul">
          <li><Link to="/configuracoes"><i className="fa-li fa fa-cog"></i>Configurações</Link></li>
          <li><Link to="/suporte"><i className="fa-li fa fa-life-ring"></i>Suporte</Link></li>
          <li><Link to="/privacidade"><i className="fa-li fa fa-user-secret"></i>Privacidade</Link></li>
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;

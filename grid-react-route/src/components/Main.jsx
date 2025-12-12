import arr from "../Cards"; 
import React from 'react';
import { Routes, Route } from 'react-router-dom';

const Main = () => {
  return (
    <main className="main-content">
      <Routes>
        {/* Rota Home → mostra seus projetos, comunicados e trending */}
        <Route
          path="/"
          element={
            <>
              <div className="column-left">
                <section className="projects">
                  <h3>Seus Projetos</h3>
                  <div className="card-grid">
                    {arr.map((project, index) => (
                      <div className="card" key={index}>
                        <span className="card-title">{project.title}</span>
                        <p className="card-description">{project.description}</p>
                        <div className="card-icons">
                          <i className="fa fa-star"></i>
                          <i className="fa fa-eye"></i>
                          <i className="fa fa-link"></i>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              <div className="column-right">
                <section className="announcements">
                  <h3>Comunicados</h3>
                  <div className="announcement-card">Site Maintenance</div>
                  <div className="announcement-card">Community Share Day</div>
                  <div className="announcement-card">Updated Privacy Policy</div>
                </section>

                <section className="trending">
                  <h3>Em Alta</h3>
                  <div className="trending-item">
                    <img src="./imagens/logan.png" alt="Avatar do usuário" className="avatarlog" />
                    <span><b>@logan</b> - Resume Builder</span>
                  </div>
                  <div className="trending-item">
                    <img src="./imagens/morgan.png" alt="Avatar do usuário" className="avatarlog" />
                    <span><b>@morgan</b> - Life Changing App</span>
                  </div>
                  <div className="trending-item">
                    <img src="./imagens/alex.png" alt="Avatar do usuário" className="avatarlog" />
                    <span><b>@alex</b> - Recipe App</span>
                  </div>
                  <div className="trending-item">
                    <img src="./imagens/jessica.png" alt="Avatar do usuário" className="avatarlog" />
                    <span><b>@jessica</b> - Travel Tracker</span>
                  </div>
                </section>
              </div>
            </>
          }
        />

        {/* Outras rotas simples */}
        <Route path="/perfil" element={<h2>Perfil</h2>} />
        <Route path="/mensagens" element={<h2>Mensagens</h2>} />
        <Route path="/historico" element={<h2>Histórico</h2>} />
        <Route path="/tarefa" element={<h2>Tarefa</h2>} />
        <Route path="/comunidade" element={<h2>Comunidade</h2>} />
        <Route path="/configuracoes" element={<h2>Configurações</h2>} />
        <Route path="/suporte" element={<h2>Suporte</h2>} />
        <Route path="/privacidade" element={<h2>Privacidade</h2>} />

        {/* Rota 404 */}
        <Route path="*" element={<h2>Página não encontrada</h2>} />
      </Routes>
    </main>
  );
};

export default Main;

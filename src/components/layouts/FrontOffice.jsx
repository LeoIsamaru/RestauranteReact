// import { Outlet } from "react-router-dom";

// // elementos a expandir para todas as rotas
// export default function FrontOffice(){

//     return <>
//     <p>Menu</p>

//         <Outlet/> 

//     <p>Rodapé</p>
//     </>
// }

import { useContext } from "react";
import { Outlet, NavLink } from "react-router-dom";
import { Navbar, Nav, Container } from "react-bootstrap";
import { AuthContext } from "../../contexts/AuthContext";

// Elementos comuns a todas as rotas: navbar + conteúdo + footer
export default function FrontOffice() {
  // Ajusta ao que o teu AuthContext exporta (user, logout)
  const { user, logout } = useContext(AuthContext);

  return (
    <>
      <Navbar expand="lg" className="site-navbar" variant="dark">
        <Container>
          <Navbar.Brand as={NavLink} to="/">🍜 Anime Izakaya</Navbar.Brand>
          <Navbar.Toggle aria-controls="main-nav" />
          <Navbar.Collapse id="main-nav">
            <Nav className="me-auto">
              {/* Ajusta os paths e os roles às tuas rotas */}
              {user?.role === "consumer" && (
                <Nav.Link as={NavLink} to="/consumer">Menu</Nav.Link>
              )}
              {user?.role === "owner" && (
                <Nav.Link as={NavLink} to="/owner">Gestão</Nav.Link>
              )}
              <Nav.Link as={NavLink} to="/kitchen">Cozinha</Nav.Link>
            </Nav>

            {user ? (
              <div className="nav-user">
                <span className="user-name">{user.name}</span>
                <span className="user-role">{user.role}</span>
                <button className="btn-logout" onClick={logout}>Sair</button>
              </div>
            ) : (
              <Nav>
                <Nav.Link as={NavLink} to="/login">Entrar</Nav.Link>
                <Nav.Link as={NavLink} to="/registo">Registar</Nav.Link>
              </Nav>
            )}
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <main className="app-main">
        <Container>
          <Outlet />
        </Container>
      </main>

      <footer className="site-footer">
        <span className="footer-brand">Anime Izakaya</span> · © 2026
      </footer>
    </>
  );
}
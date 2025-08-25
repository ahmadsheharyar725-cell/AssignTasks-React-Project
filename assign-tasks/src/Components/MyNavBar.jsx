  import React, { useContext } from 'react'

  import { Navbar, Nav, Container, Button } from "react-bootstrap";
  import { Link, useNavigate } from "react-router-dom";
  import { FaWater, FaUsers } from "react-icons/fa"
import { AuthContext } from '../Context/AuthContext';
  const MyNavBar=()=>{
    const{currentUser,logout}=useContext(AuthContext);
    const navigate=useNavigate();
    const handleLogout=async()=>{
      try{
        await logout();
        navigate("/auth");
      }catch(err){
        alert(err.message);
      }
    }
      return(<>
      <Navbar
        expand="lg"
        className="bg-dark bg-gradient shadow-lg sticky-top"
        style={{ backgroundImage: "linear-gradient(90deg, #6f42c1, #d63384)" }}
        variant="dark"
      >
        <Container>
          
          <Navbar.Brand as={Link} to="/" className="fw-bold text-warning">
            <FaWater style={{ color: "#FFD700", fontSize: "1.5rem" }} />
            <FaUsers style={{ color: "#FFD700", fontSize: "1.5rem", marginLeft: "5px" }} />
            <span style={{ color: "white", marginLeft: "8px" }}>Team Flow</span>
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="main-navbar" />
          <Navbar.Collapse id="main-navbar">
            <Nav className="ms-auto">
              <Nav.Link as={Link} to="/" className="fw-semibold text-light">
                Home
              </Nav.Link>
              <Nav.Link as={Link} to="/team" className="fw-semibold text-light">
                Team
              </Nav.Link>
              <Nav.Link as={Link} to="/tasks" className="fw-semibold text-light">
                Tasks
              </Nav.Link>

              {currentUser ? (
              <>
                <Button
                  as={Link}
                  to="/assign-task"
                  variant="success"
                  className="ms-3 fw-bold"
                >
                  + Assign Task
                </Button>
                <Button
                  variant="danger"
                  className="ms-3 fw-bold"
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </>
            ) : (
              <Nav.Link as={Link} to="/auth" className="fw-semibold text-light ms-3">
                Login / Signup
              </Nav.Link>
            )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      </>)
  }
  export default MyNavBar;
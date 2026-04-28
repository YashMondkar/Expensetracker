import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Navbar, Nav, Container, Badge } from 'react-bootstrap';

function AppNavbar({ expenseCount }) {
  const location = useLocation();

  return (
    <Navbar bg="white" expand="lg" className="shadow-sm sticky-top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center gap-2">
          <span style={{ fontSize: '1.75rem' }}>💰</span>
          <span className="fw-bold" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Expense Tracker
          </span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            <Nav.Link
              as={Link}
              to="/"
              className={location.pathname === '/' ? 'fw-semibold active' : ''}
              style={{ color: location.pathname === '/' ? '#667eea' : '#495057' }}
            >
              Dashboard
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/expenses"
              className={location.pathname === '/expenses' ? 'fw-semibold active' : ''}
              style={{ color: location.pathname === '/expenses' ? '#667eea' : '#495057' }}
            >
              Expenses
              <Badge bg="primary" className="ms-2" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                {expenseCount}
              </Badge>
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/add"
              className="ms-lg-3"
            >
              <span className="btn btn-primary btn-sm px-3 py-2">
                + Add Expense
              </span>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;


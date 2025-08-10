import React from 'react';
import './pages.css';
import { Container } from 'react-bootstrap';

export default function About() {
  return (
    <Container className="page-section">
      <h2>About Us</h2>
      <p>We are a dedicated community building a lifeline: a blood bank serving everyone in need. Our mission is to connect donors and patients with care, transparency, and speed.</p>
    </Container>
  );
}

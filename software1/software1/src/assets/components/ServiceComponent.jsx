import React from 'react';
import './pages.css';
import { Container, Row, Col, Card } from 'react-bootstrap';

export default function Service() {
  const services = [
    { title: 'Register as Donor', text: 'Quickly sign up and contribute by becoming a donor.' },
    { title: 'Request Blood', text: 'Submit blood requests and find matches fast.' },
    { title: 'View Stock', text: 'Check availability by blood type on the spot.' },
  ];

  return (
    <Container className="page-section">
      <h2>Our Services</h2>
      <Row>
        {services.map((s, idx) => (
          <Col md={4} key={idx}>
            <Card className="mb-3">
              <Card.Body>
                <Card.Title>{s.title}</Card.Title>
                <Card.Text>{s.text}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

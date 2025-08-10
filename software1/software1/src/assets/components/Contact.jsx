import React, { useState } from 'react';
import './pages.css';
import { Container, Form, Button } from 'react-bootstrap';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thanks, ${form.name}! Your message has been received.`);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <Container className="page-section">
      <h2>Contact Us</h2>
      <Form onSubmit={handleSubmit} className="contact-form">
        <Form.Group controlId="contactName" className="mb-3">
          <Form.Label>Name</Form.Label>
          <Form.Control name="name" value={form.name} onChange={handleChange} placeholder="Enter your name" required />
        </Form.Group>
        <Form.Group controlId="contactEmail" className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control type="email" name="email" value={form.email} onChange={handleChange} placeholder="Enter your email" required />
        </Form.Group>
        <Form.Group controlId="contactMessage" className="mb-3">
          <Form.Label>Message</Form.Label>
          <Form.Control as="textarea" rows={4} name="message" value={form.message} onChange={handleChange} placeholder="How can we help?" required />
        </Form.Group>
        <Button variant="primary" type="submit">
          Send Message
        </Button>
      </Form>
    </Container>
  );
}

import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import ContactForm from '../components/ContactForm';
import { personalInfo, socialLinks } from '../data/portfolioData';

const Contact: React.FC = () => {
  return (
    <Container className="py-5">
      <Row className="mb-5">
        <Col className="text-center">
          <h1>Contact Me</h1>
          <p className="lead text-muted">
            Message me
          </p>
        </Col>
      </Row>

      <Row>
        <Col lg={5} className="mb-4 mb-lg-0">
          <Card className="h-100">
            <Card.Body className="p-4">
              <h3 className="mb-4">Get in Touch</h3>

              <div className="mb-4">
                <h5 className="mb-2"> Location</h5>
                <p className="text-muted">{personalInfo.contact.location}</p>
              </div>

              <div className="mb-4">
                <h5 className="mb-2"> Email</h5>
                <p className="text-muted">
                  <a href={`mailto:${personalInfo.contact.email}`} className="text-decoration-none">
                    {personalInfo.contact.email}
                  </a>
                </p>
              </div>

              {personalInfo.contact.phone && (
                <div className="mb-4">
                  <h5 className="mb-2"> Phone</h5>
                  <p className="text-muted">{personalInfo.contact.phone}</p>
                </div>
              )}

              <div className="mb-4">
                <h5 className="mb-3"> Social Media</h5>
                <div className="d-flex flex-column gap-2">
                  {socialLinks.map((link) => (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-decoration-none"
                    >
                      {link.icon} {link.platform}
                    </a>
                  ))}
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={7}>
          <Card>
            <Card.Body className="p-4">
              <h3 className="mb-4">Send me a message</h3>
              <ContactForm />
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Contact;
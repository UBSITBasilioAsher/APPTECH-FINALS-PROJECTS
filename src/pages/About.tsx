import React from 'react';
import { Container, Row, Col, Card, ListGroup, Badge } from 'react-bootstrap';
import { personalInfo, skills, socialLinks } from '../data/portfolioData';

const About: React.FC = () => {
  return (
    <Container className="py-5">
      <Row className="mb-5">
        <Col className="text-center">
          <h1>About Me</h1>
          <p className="lead text-muted">
            Get to know more about my background and expertise
          </p>
        </Col>
      </Row>

      {/* Personal Info Section */}
      <Row className="mb-5 align-items-center">
        <Col lg={6} className="mb-4 mb-lg-0">
          <h2 className="mb-3">{personalInfo.name}</h2>
          <h4 className="text-primary mb-3">{personalInfo.title}</h4>
          <p className="text-muted">{personalInfo.bio}</p>

          <ListGroup variant="flush" className="mt-4">
            <ListGroup.Item>
              <strong> Email:</strong> {personalInfo.contact.email}
            </ListGroup.Item>
            {personalInfo.contact.phone && (
              <ListGroup.Item>
                <strong>📱 Phone:</strong> {personalInfo.contact.phone}
              </ListGroup.Item>
            )}
            <ListGroup.Item>
              <strong> Location:</strong> {personalInfo.contact.location}
            </ListGroup.Item>
          </ListGroup>

          {/* Social Links */}
          <div className="mt-4">
            <h5>Connect with me:</h5>
            <div className="d-flex gap-3 mt-2">
              {socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-decoration-none"
                  style={{ fontSize: '1.5rem' }}
                >
                  {link.icon} {link.platform}
                </a>
              ))}
            </div>
          </div>
        </Col>
      </Row>

      {/* Skills Section */}
      <Row className="mb-5">
        <Col>
          <h2 className="text-center mb-4">Technical Skills</h2>
          <Row className="g-4">
            {skills.map((skill) => (
              <Col key={skill.id} md={6} lg={4}>
                <Card className="h-100">
                  <Card.Body>
                    <div className="d-flex align-items-center mb-3">
                      <span style={{ fontSize: '2rem', marginRight: '1rem' }}>
                        {skill.icon}
                      </span>
                      <div>
                        <h5 className="mb-1">{skill.name}</h5>
                        <Badge bg="secondary">{skill.level}</Badge>
                      </div>
                    </div>
                    <Card.Text className="text-muted">
                      {skill.description}
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Col>
      </Row>

      {/* Education/Experience Section */}
      <Row>
        <Col className="text-center">
          <Card className="bg-light">
            <Card.Body className="p-5">
              <h3 className="mb-4">Learning Journey</h3>
              <p className="text-muted mb-0">
                Continuously learning and improving my skills in web development.
                Currently expanding my knowledge in cloud computing and DevOps practices.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default About;
import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { skills } from '../data/portfolioData';
import SkillCard from '../components/SkillCard';

const Home: React.FC = () => {
  // Display only first 3 skills on home page
  const featuredSkills = skills.slice(0, 3);

  return (
    <Container className="py-5">
      {/* Hero Section */}
      <Row className="align-items-center mb-5">
        <Col md={8} className="mx-auto text-center">
          <h1 className="display-4 mb-3">Welcome to My Portfolio</h1>
          <p className="lead text-muted mb-4">
            I'm a passionate developer creating amazing web experiences with modern technologies.
            Explore my work and get to know me better!
          </p>
          {/*<Button as={Link} to="/contact" variant="primary" size="lg">
            Get In Touch
          </Button>*/}
        </Col>
      </Row>

      {/* Featured Skills Section */}
      <Row className="mb-5">
        <Col className="text-center mb-4">
          <h2>Featured Skills</h2>
          <p className="text-muted">Technologies I work with</p>
        </Col>
      </Row>

      <Row className="g-4">
        {featuredSkills.map((skill) => (
          <Col key={skill.id} md={4}>
            <SkillCard skill={skill} />
          </Col>
        ))}
      </Row>

      {/* Call to Action */}
      <Row className="mt-5 pt-4">
        <Col md={8} className="mx-auto">
          <Card className="bg-light text-center">
            <Card.Body className="p-5">
              <Card.Title as="h3" className="mb-3">
                Ready to work together?
              </Card.Title>
              <Card.Text className="text-muted mb-4">
                Let's create something amazing! I'm always open to new opportunities
                and interesting projects.
              </Card.Text>
              {/*<Button as={Link} to="/contact" variant="outline-primary" size="lg">*/
                /*Contact Me
        </Button>*/}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Home;
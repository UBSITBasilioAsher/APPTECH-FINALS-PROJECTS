import React from 'react';
import { Card, Badge } from 'react-bootstrap';
import { Skill } from '../types';

interface SkillCardProps {
  skill: Skill;
}

const SkillCard: React.FC<SkillCardProps> = ({ skill }) => {
  return (
    <Card className="h-100 shadow-sm hover-effect">
      <Card.Body>
        <div className="text-center mb-3">
          <span style={{ fontSize: '3rem' }}>{skill.icon}</span>
        </div>
        <Card.Title className="text-center mb-3">{skill.name}</Card.Title>
        <div className="text-center mb-3">
          <Badge bg="primary" pill>
            {skill.level}
          </Badge>
        </div>
        <Card.Text className="text-muted text-center">
          {skill.description}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

export default SkillCard;
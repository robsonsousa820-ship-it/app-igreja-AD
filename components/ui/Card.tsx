
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  media?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ children, className = '', media }) => {
  return (
    <div className={`bg-white dark:bg-dark-card rounded-lg shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 flex flex-col ${className}`}>
      {media}
      <div className="p-6 flex-grow flex flex-col">
        {children}
      </div>
    </div>
  );
};

export default Card;

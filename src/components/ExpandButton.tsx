import React, { useEffect, useState } from 'react';
import './ExpandButton.css';

interface ButtonConfig {
  icon: string;
  label: string;
  action: () => void;
  color: string;
}

interface ExpandButtonProps {
  expanded: boolean;
  onToggle: () => void;
  config: {
    mainIcon: string;
    buttons: ButtonConfig[];
  };
}

const ExpandButton: React.FC<ExpandButtonProps> = ({ expanded, onToggle, config }) => {
  const [visibleButtons, setVisibleButtons] = useState<number[]>([]);

  useEffect(() => {
    if (expanded) {
      // Animate buttons in one by one
      const timers = config.buttons.map((_, index) => 
        setTimeout(() => {
          setVisibleButtons(prev => [...prev, index]);
        }, index * 100)
      );
      
      return () => {
        timers.forEach(timer => clearTimeout(timer));
      };
    } else {
      // Animate buttons out in reverse order
      const timers = [...config.buttons].reverse().map((_, index) => 
        setTimeout(() => {
          setVisibleButtons(prev => prev.slice(0, -1));
        }, index * 50)
      );
      
      return () => {
        timers.forEach(timer => clearTimeout(timer));
      };
    }
  }, [expanded, config.buttons.length]);

  return (
    <div className="expand-button-container">
      <div className={`expand-button-wrapper ${expanded ? 'expanded' : ''}`}>
        {/* Action Buttons */}
        {config.buttons.map((button, index) => (
          <button
            key={index}
            className={`action-button ${visibleButtons.includes(index) ? 'visible' : ''}`}
            onClick={button.action}
            style={{ 
              '--button-color': button.color,
              '--button-index': index 
            } as React.CSSProperties}
            aria-label={button.label}
            title={button.label}
          >
            <span className="button-icon">{button.icon}</span>
            <span className="button-label">{button.label}</span>
          </button>
        ))}
        
        {/* Main Button */}
        <button
          className={`main-button ${expanded ? 'expanded' : ''}`}
          onClick={onToggle}
          aria-label={expanded ? 'Collapse menu' : 'Expand menu'}
          aria-expanded={expanded}
        >
          <span className="main-icon">{config.mainIcon}</span>
          <span className="button-tooltip">
            {expanded ? 'Close Menu' : 'Open Menu'}
          </span>
        </button>
      </div>
    </div>
  );
};

export default ExpandButton;
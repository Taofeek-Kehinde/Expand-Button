
import ExpandButton from './components/ExpandButton';
import './App.css';
import { useState } from 'react';

function App() {
  const [expanded, setExpanded] = useState(false);

  const handleExpand = () => {
    setExpanded(!expanded);
  };

  const handleAction1 = () => {
    alert('Action 1 clicked!');
  };

  const handleAction2 = () => {
    alert('Action 2 clicked!');
  };

  const handleAction3 = () => {
    alert('Action 3 clicked!');
  };

  const buttonConfig = {
    mainIcon: expanded ? '✕' : '+',
    buttons: [
      { icon: '⭐', label: 'Star', action: handleAction1, color: '#FFD700' },
      { icon: '❤️', label: 'Love', action: handleAction2, color: '#FF6B6B' },
      { icon: '📁', label: 'Save', action: handleAction3, color: '#4ECDC4' },
      { icon: '📤', label: 'Share', action: () => alert('Share clicked!'), color: '#45B7D1' },
      { icon: '⚙️', label: 'Settings', action: () => alert('Settings clicked!'), color: '#96CEB4' },
    ],
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Animated Expand Button</h1>
        <p>Click the main button to expand/collapse</p>
      </header>

      <main className="app-main">
        <div className="button-container">
          <ExpandButton
            expanded={expanded}
            onToggle={handleExpand}
            config={buttonConfig}
          />
          
          <div className="state-indicator">
            <div className={`state-badge ${expanded ? 'expanded' : 'collapsed'}`}>
              {expanded ? 'EXPANDED' : 'COLLAPSED'}
            </div>
          </div>
        </div>

        {/* <div className="instructions">
          <h2>Features:</h2>
          <ul>
            <li> Smooth animations on expand/collapse</li>
            <li> Fully responsive design</li>
            <li> Hover effects on all buttons</li>
            <li> Accessible with ARIA labels</li>
            <li> Clean TypeScript implementation</li>
          </ul>
        </div> */}
      </main>

      <footer className="app-footer">
        <p>Done by Taofeek Kehinde</p>
      </footer>
    </div>
  );
}

export default App;
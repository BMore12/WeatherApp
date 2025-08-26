import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { LocationProvider } from './context/LocationContext';
import { UnitProvider } from './context/UnitContext';
import Home from './pages/Home';
import Settings from './pages/Settings';
import './assets/styles/main.css';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <LocationProvider>
        <UnitProvider>
          <Router>
            <Switch>
              <Route path="/" exact component={Home} />
              <Route path="/settings" component={Settings} />
            </Switch>
          </Router>
        </UnitProvider>
      </LocationProvider>
    </ThemeProvider>
  );
};

export default App;
import React from 'react';
import { BrowserRouter as Router, Route, Switch, Redirect } from 'react-router-dom';
import Login from './pages/Login';
import Feed from './pages/Feed';
import StoryDetail from './pages/StoryDetail';
import AuthGuard from './components/AuthGuard';

const App: React.FC = () => (
  <Router>
    <Switch>
      <Route exact path="/login" component={Login} />
      <Route exact path="/home">
        <AuthGuard>
          <Feed />
        </AuthGuard>
      </Route>
      <Route exact path="/story/:id">
        <AuthGuard>
          <StoryDetail />
        </AuthGuard>
      </Route>
      <Route exact path="/">
        <Redirect to="/home" />
      </Route>
    </Switch>
  </Router>
);

export default App;

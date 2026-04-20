import { useState } from 'react';
import styles from './app.module.css';

function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username && password) onLogin();
  };

  return (
    <div className={styles.screen}>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Log In</button>
      </form>
    </div>
  );
}

function DashboardScreen({ onLogout }: { onLogout: () => void }) {
  return (
    <div className={styles.screen}>
      <h1>Dashboard</h1>
      <p>Welcome! You are logged in.</p>
      <button onClick={onLogout}>Log Out</button>
    </div>
  );
}

export function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  return loggedIn ? (
    <DashboardScreen onLogout={() => setLoggedIn(false)} />
  ) : (
    <LoginScreen onLogin={() => setLoggedIn(true)} />
  );
}

export default App;

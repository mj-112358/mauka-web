import React, { useState } from 'react';
import { signUp, signIn, signOut } from './AuthService';

const Auth: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSignUp = async () => {
    const { error } = await signUp(email, password);
    setMessage(error ? error.message : 'Sign up successful! Check your email for confirmation.');
  };

  const handleSignIn = async () => {
    const { error } = await signIn(email, password);
    setMessage(error ? error.message : 'Login successful!');
  };

  const handleSignOut = async () => {
    const { error } = await signOut();
    setMessage(error ? error.message : 'Signed out successfully!');
  };

  return (
    <div className="auth-container">
      <h2>Login / Sign Up</h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <button onClick={handleSignUp}>Sign Up</button>
      <button onClick={handleSignIn}>Login</button>
      <button onClick={handleSignOut}>Sign Out</button>
      <p>{message}</p>
    </div>
  );
};

export default Auth;

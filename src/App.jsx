import React, { useState } from 'react';
import './App.css'
function App() {
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!userName || !password) {
      setError('Të dy fushat janë të detyrueshme');
      setSuccess(false);
      return;
    }

    if (userName === 'admin' && password === 'password') {
      setError('');
      setSuccess(true);
    } else {
      setError('Emri i përdoruesit ose fjalëkalimi është i pasaktë');
      setSuccess(false);
    }
  };

  return (
    <div className='App'>
      <div className='login-container'>
        <h2>Login</h2>

        {error && <div className='error-message'>{error}</div>}
        {success && <div className='success-message'>Login me sukses!</div>}

        <form onSubmit={handleSubmit}>
          <div className='input-group'>
            <label>Emri i përdoruesit</label>
            <input
              type='text'
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
            />
          </div>

          <div className='input-group'>
            <label>Fjalëkalimi</label>
            <input
              type='password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder='Shkruani fjalëkalimin tuaj'
            />
          </div>

          <button type='submit' className='submit-button'>Login</button>
        </form>
      </div>
    </div>
  );
}

export default App;

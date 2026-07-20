import { useState } from 'react';

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isLogin && formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    alert(isLogin ? 'Login submitted successfully' : 'Signup submitted successfully');
  };

  return (
    <div className="page-shell">
      <div className="card">
        <div className="switcher">
          <button className={!isLogin ? 'inactive' : ''} onClick={() => setIsLogin(true)}>
            Login
          </button>
          <button className={isLogin ? 'inactive' : ''} onClick={() => setIsLogin(false)}>
            Sign Up
          </button>
        </div>

        <h1>{isLogin ? 'Welcome back' : 'Create your account'}</h1>
        <p>{isLogin ? 'Log in to continue managing your business.' : 'Sign up to start tracking your business faster.'}</p>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <label>
              Full name
              <input name="name" type="text" placeholder="Alex Morgan" value={formData.name} onChange={handleChange} required />
            </label>
          )}

          <label>
            Email
            <input name="email" type="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} required />
          </label>

          <label>
            Password
            <input name="password" type="password" placeholder="••••••••" value={formData.password} onChange={handleChange} required />
          </label>

          {!isLogin && (
            <label>
              Confirm password
              <input name="confirmPassword" type="password" placeholder="Repeat password" value={formData.confirmPassword} onChange={handleChange} required />
            </label>
          )}

          <button type="submit" className="submit-btn">
            {isLogin ? 'Log In' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;

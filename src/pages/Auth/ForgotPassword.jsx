import React from 'react';
import { Link } from 'react-router-dom';

const ForgotPassword = () => {
  return (
    <div className="page forgot-password">
      <h1>Forgot Password</h1>
      <p>Enter your email address and we will send you a link to reset your password.</p>
      <form>
        <label>
          Email
          <input type="email" name="email" placeholder="you@example.com" />
        </label>
        <button type="submit">Send reset link</button>
      </form>
      <p>
        Remembered your password? <Link to="/login">Back to login</Link>
      </p>
    </div>
  );
};

export default ForgotPassword;

import React from 'react';
import { useParams, Link } from 'react-router-dom';

const ResetPassword = () => {
  const { token } = useParams();

  return (
    <div className="page reset-password">
      <h1>Reset Password</h1>
      <p>Enter your new password below.</p>
      <form>
        <label>
          New Password
          <input type="password" name="password" />
        </label>
        <label>
          Confirm Password
          <input type="password" name="confirmPassword" />
        </label>
        <button type="submit">Reset password</button>
      </form>
      <p className="mt-2 text-sm text-gray-500">Token: {token}</p>
      <p>
        Back to <Link to="/login">Login</Link>
      </p>
    </div>
  );
};

export default ResetPassword;

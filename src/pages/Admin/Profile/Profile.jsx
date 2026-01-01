import React from 'react';
import { useAuth } from '../../../context/Store';

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">My Profile</h1>
      <div className="bg-white shadow-md rounded-lg p-6">
        {user ? (
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-semibold">Personal Information</h2>
              <div className="mt-2 space-y-2">
                <p>
                  <span className="font-medium">Name:</span> {user.name || 'Not provided'}
                </p>
                <p>
                  <span className="font-medium">Email:</span> {user.email || 'Not provided'}
                </p>
                <p>
                  <span className="font-medium">Role:</span> {user.role || 'User'}
                </p>
              </div>
            </div>
            {/* Add more profile fields and edit functionality as needed */}
          </div>
        ) : (
          <p>Loading profile information...</p>
        )}
      </div>
    </div>
  );
};

export default Profile;

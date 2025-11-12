
import React from 'react';
import type { User } from '../types';

interface HeaderProps {
  user: User | null;
  authLoading: boolean;
}

const Header: React.FC<HeaderProps> = ({ user, authLoading }) => {
  const getAuthStatus = () => {
    if (authLoading) {
      return <span className="text-gray-500">Connecting...</span>;
    }
    if (user) {
      return (
        <span>
          User ID: <strong className="font-semibold">{user.uid.substring(0, 8)}...</strong>
        </span>
      );
    }
    return <span className="text-red-500">Authentication Failed</span>;
  };

  return (
    <header className="px-4 md:px-8 py-4 border-b-2 border-black flex justify-between items-center flex-shrink-0">
      <h1 className="text-2xl font-semibold">Learning Checkpoint</h1>
      <div className="text-sm font-light hidden sm:block">{getAuthStatus()}</div>
    </header>
  );
};

export default Header;

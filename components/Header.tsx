
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin } from 'lucide-react';

interface HeaderProps {
  title?: string;
  location?: string;
  showBackButton?: boolean;
  actionIcon?: React.ReactNode;
}

const Header: React.FC<HeaderProps> = ({ title, location, showBackButton, actionIcon }) => {
  const navigate = useNavigate();

  return (
    <header className="p-4 flex items-center justify-between">
      <div className="flex items-center">
        {showBackButton && (
          <button onClick={() => navigate(-1)} className="mr-4 p-2">
            <ArrowLeft className="w-6 h-6" />
          </button>
        )}
        {location && (
          <>
            <MapPin className="w-5 h-5 mr-2 text-text-secondary" />
            <h1 className="text-lg font-semibold">{location}</h1>
          </>
        )}
        {title && <h1 className="text-lg font-semibold">{title}</h1>}
      </div>
      {actionIcon && <div className="p-2">{actionIcon}</div>}
    </header>
  );
};

export default Header;

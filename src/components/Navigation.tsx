import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { navigation } from '../data/navigation';
import { ActiveSectionContext } from '../contexts/ActiveSectionContext';
import { ArrowRight } from 'lucide-react';

const Navigation: React.FC = () => {
  const { activeSection } = useContext(ActiveSectionContext);
  const navigate = useNavigate();

  const handleClick = (path: string, id: string) => {
    // navigate then scroll (App effect will also attempt to scroll)
    navigate(path);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="space-y-2">
      {navigation.map((item) => (
        <button
          key={item.id}
          onClick={() => handleClick(item.path, item.id)}
          className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 text-left group ${
            activeSection === item.id
              ? 'bg-gray-900 text-white shadow-lg'
              : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
          }`}
        >
          <span className="font-medium">{item.name}</span>
          <ArrowRight 
            size={16}
            className={`transition-transform duration-300 ${activeSection === item.id ? 'translate-x-1' : 'group-hover:translate-x-1'}`}
          />
        </button>
      ))}
    </nav>
  );
};

export default Navigation;

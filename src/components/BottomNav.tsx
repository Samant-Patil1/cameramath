import { NavLink } from 'react-router-dom';
import { BookOpen, Camera, Bookmark } from 'lucide-react';

const links = [
  { to: '/practice', label: 'Practice', icon: BookOpen },
  { to: '/camera', label: 'Camera', icon: Camera },
  { to: '/saved', label: 'Saved', icon: Bookmark },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 safe-bottom z-50">
      <div className="max-w-2xl mx-auto flex justify-around">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex flex-col items-center py-2 px-4 text-xs ${
                isActive ? 'text-blue-400' : 'text-slate-400'
              }`
            }
          >
            <link.icon className="w-5 h-5 mb-1" />
            {link.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

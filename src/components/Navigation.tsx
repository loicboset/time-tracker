import { Clock3, History } from 'lucide-react';
import { NavLink } from 'react-router';
import { cn } from '@/lib/utils';

const links = [
  { to: '/', label: 'Timer', icon: Clock3 },
  { to: '/sessions', label: 'Sessions', icon: History },
];

type NavigationProps = {
  onNavigate?: () => void;
};

const Navigation = ({ onNavigate }: NavigationProps) => (
  <nav aria-label="Main navigation" className="flex flex-col gap-1">
    {links.map(({ to, label, icon: Icon }) => (
      <NavLink
        key={to}
        to={to}
        end={to === '/'}
        onClick={onNavigate}
        className={({ isActive }) =>
          cn(
            'flex min-h-11 items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-sidebar-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring',
            isActive &&
              'bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary hover:text-sidebar-primary-foreground',
          )
        }
      >
        <Icon className="size-4" aria-hidden="true" />
        {label}
      </NavLink>
    ))}
  </nav>
);

export default Navigation;

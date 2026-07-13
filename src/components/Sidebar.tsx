import { TimerReset } from 'lucide-react';
import Navigation from './Navigation';

const Sidebar = () => (
  <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-sidebar-border bg-sidebar p-5 md:flex">
    <div className="mb-8 flex items-center gap-3 px-2">
      <span className="flex size-9 items-center justify-center rounded-xl bg-sidebar-primary text-sidebar-primary-foreground">
        <TimerReset className="size-5" aria-hidden="true" />
      </span>
      <div>
        <p className="font-semibold leading-tight">Time tracker</p>
        <p className="text-xs text-muted-foreground">Stay focused</p>
      </div>
    </div>
    <Navigation />
  </aside>
);

export default Sidebar;

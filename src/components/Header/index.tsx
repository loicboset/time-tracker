import { useState } from 'react';
import { Menu, TimerReset } from 'lucide-react';
import Navigation from '@/components/Navigation';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import ThemeToggle from './ThemeToggle';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/90 px-4 py-3 backdrop-blur md:px-6">
      <div className="flex items-center justify-between md:justify-end">
        <div className="md:hidden">
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger
              className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-secondary text-secondary-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              aria-label="Open navigation menu"
            >
              <Menu className="size-4" aria-hidden="true" />
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <div className="mb-1 flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <TimerReset className="size-5" aria-hidden="true" />
                  </span>
                  <SheetTitle>Time tracker</SheetTitle>
                </div>
                <SheetDescription>Choose where you want to go.</SheetDescription>
              </SheetHeader>
              <div className="mt-8">
                <Navigation onNavigate={() => setMenuOpen(false)} />
              </div>
            </SheetContent>
          </Sheet>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
};

export default Header;

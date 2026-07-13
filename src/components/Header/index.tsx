import ThemeToggle from './ThemeToggle';

const Header = () => (
  <header className="border-b border-border bg-background/95 px-4 py-3 backdrop-blur">
    <div className="flex justify-end">
      <ThemeToggle />
    </div>
  </header>
);

export default Header;

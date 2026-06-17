import { UserMenu } from "./user-menu";
import { ThemeToggle } from "./theme-toggle";
export function Navbar() {
  return (
    <header
      className="
      h-16
      border-b
      px-6
      flex
      items-center
      justify-between
      "
    >
      <h1 className="font-semibold">AI Document Assistant</h1>
      <ThemeToggle />
      <UserMenu />
    </header>
  );
}

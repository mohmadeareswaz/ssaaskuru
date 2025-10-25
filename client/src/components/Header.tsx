import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Wallet } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

interface HeaderProps {
  onConnectWallet: () => void;
}

export function Header({ onConnectWallet }: HeaderProps) {
  const [location] = useLocation();
  const isLiteMode = location === "/" || location === "/swap";
  const isProMode = location === "/discover";

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-lg px-3 py-2" data-testid="link-home">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-br from-primary to-chart-2">
            <span className="text-lg font-bold text-primary-foreground">K</span>
          </div>
          <span className="hidden text-lg font-bold sm:inline">Kuru</span>
        </Link>

        {/* Mode Toggle */}
        <div className="flex items-center gap-1 rounded-xl bg-muted p-1">
          <Link
            href="/swap"
            className={`rounded-lg px-6 py-2 text-sm font-semibold transition-colors ${
              isLiteMode
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover-elevate"
            }`}
            data-testid="link-lite"
          >
            Lite
          </Link>
          <Link
            href="/discover"
            className={`rounded-lg px-6 py-2 text-sm font-semibold transition-colors ${
              isProMode
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover-elevate"
            }`}
            data-testid="link-pro"
          >
            Pro
          </Link>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button
            onClick={onConnectWallet}
            className="gap-2"
            data-testid="button-connect-wallet"
          >
            <Wallet className="h-4 w-4" />
            <span className="hidden sm:inline">Connect wallet</span>
          </Button>
        </div>
      </div>
    </header>
  );
}

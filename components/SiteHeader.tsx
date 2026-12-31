import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import {
  OrganizationSwitcher,
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
  useAuth,
} from "@clerk/nextjs";
import { usePathname } from "next/navigation";

export default function SiteHeader() {
  const pathname = usePathname();
  const { isSignedIn } = useAuth();
  const isLandingPage = pathname === "/";
  return (
    <header className="fixed inset-x-0 top-0 z-20 flex h-18 items-center justify-between border-b border-white/6 bg-background/70 px-6 backdrop-blur-md md:px-10">
      <Link href={isSignedIn && !isLandingPage ? "/dashboard" : "/"}>
        <Image
          src="/logo/varqzuno-logo-on-dark-600w.png"
          alt="Vaqzuno Logo"
          height={160}
          width={314}
          className="h-9 w-auto"
          priority
        />
      </Link>
      {isLandingPage && (
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <Link
            href="#product"
            className="transition-colors hover:text-foreground">
            Product
          </Link>
          <Link
            href="#how-it-works"
            className="transition-colors hover:text-foreground">
            How it works
          </Link>
          <Link
            href="#pricing"
            className="transition-colors hover:text-foreground">
            Pricing
          </Link>
        </nav>
      )}
      <div className="flex items-center gap-3">
        <Show when="signed-out">
          <SignInButton mode="modal">
            <Button variant="ghost" size="sm">
              Sign up
            </Button>
          </SignInButton>
          <SignUpButton mode="modal">
            <Button size="sm">Get started</Button>
          </SignUpButton>
        </Show>
        <Show when="signed-in">
          <OrganizationSwitcher
            afterCreateOrganizationUrl="/dashboard"
            afterSelectOrganizationUrl="/dashboard"
          />
          {isLandingPage && (
            <Button size="sm" asChild>
              <Link href="/dashboard">Dashboard</Link>
            </Button>
          )}
          <UserButton />
        </Show>
      </div>
    </header>
  );
}

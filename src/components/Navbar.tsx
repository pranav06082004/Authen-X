
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  History,
  User,
  Layout,
  LogOut,
} from "lucide-react";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import Logo from "@/components/Logo";

type NavbarVariant = "public" | "authenticated" | "back";

interface NavbarProps {
  variant?: NavbarVariant;
  currentPage?: "home" | "about" | "contact";
}

export const Navbar = ({
  variant = "public",
  currentPage,
}: NavbarProps) => {
  const navigate = useNavigate();
  const { userRole } = useAuth();

  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      toast.error("Failed to sign out. Please try again.");
      return;
    }

    toast.success("Signed out successfully");
    navigate("/");
  };

  // Public navigation: Home, About, Contact
  if (variant === "public") {
    return (
      <nav className="fixed top-0 w-full z-50 glass-card border-b border-border/50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" aria-label="Authen-X home">
              <Logo />
            </Link>

            <div className="flex items-center gap-6">
              <Link
                to="/"
                className={
                  currentPage === "home"
                    ? "text-primary font-medium"
                    : "text-foreground hover:text-primary transition-colors"
                }
              >
                Home
              </Link>

              <Link
                to="/about"
                className={
                  currentPage === "about"
                    ? "text-primary font-medium"
                    : "text-foreground hover:text-primary transition-colors"
                }
              >
                About
              </Link>

              <Link
                to="/contact"
                className={
                  currentPage === "contact"
                    ? "text-primary font-medium"
                    : "text-foreground hover:text-primary transition-colors"
                }
              >
                Contact
              </Link>

              <Link to="/auth">
                <Button className="bg-gradient-hero">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  // Authenticated navigation: Dashboard
  if (variant === "authenticated") {
    return (
      <nav className="glass-card border-b border-border/50">
        <div className="container mx-auto px-4 py-4 sm:px-6">
          <div className="flex items-center justify-between gap-2">
            <Link to="/" aria-label="Authen-X home" className="shrink-0">
              <Logo />
            </Link>

            <div className="flex shrink-0 items-center gap-1 sm:gap-2">
              <Button
                variant="ghost"
                onClick={() => navigate("/history")}
                className="gap-0 px-2 sm:gap-2 sm:px-4"
                title="Analysis history"
                aria-label="Analysis history"
              >
                <History className="h-4 w-4 sm:mr-2" />
                <span className="sr-only sm:not-sr-only">History</span>
              </Button>

              {userRole === "admin" && (
                <Button
                  variant="ghost"
                  onClick={() => navigate("/admin")}
                  className="gap-0 px-2 sm:gap-2 sm:px-4"
                  title="Admin"
                  aria-label="Admin"
                >
                  <Layout className="h-4 w-4 sm:mr-2" />
                  <span className="sr-only sm:not-sr-only">Admin</span>
                </Button>
              )}

              <Button
                variant="ghost"
                onClick={() => navigate("/profile")}
                className="gap-0 px-2 sm:gap-2 sm:px-4"
                title="Profile"
                aria-label="Profile"
              >
                <User className="h-4 w-4 sm:mr-2" />
                <span className="sr-only sm:not-sr-only">Profile</span>
              </Button>

              <Button
                variant="outline"
                onClick={handleSignOut}
                className="gap-0 px-2 sm:gap-2 sm:px-4"
                title="Sign out"
                aria-label="Sign out"
              >
                <LogOut className="h-4 w-4 sm:mr-2" />
                <span className="sr-only sm:not-sr-only">Sign Out</span>
              </Button>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  // Back navigation: History, Profile, Admin
  if (variant === "back") {
    return (
      <nav className="glass-card border-b border-border/50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={() => navigate("/dashboard")}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>

            <Link to="/" aria-label="Authen-X home">
              <Logo />
            </Link>
          </div>
        </div>
      </nav>
    );
  }

  return null;
};

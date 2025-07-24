import { Button } from "@/components/ui/button";
import { LogIn, UserPlus } from "lucide-react";

interface AuthButtonsProps {
  onLogin: () => void;
  onRegister: () => void;
}

export const AuthButtons = ({ onLogin, onRegister }: AuthButtonsProps) => {
  return (
    <div className="flex gap-3">
      <Button 
        variant="ghost" 
        size="sm" 
        onClick={onLogin}
        className="text-white hover:bg-glass-bg border border-glass-border backdrop-blur-sm"
      >
        <LogIn className="w-4 h-4 mr-2" />
        Login
      </Button>
      <Button 
        size="sm" 
        onClick={onRegister}
        className="bg-adventure-gradient text-white hover:opacity-90"
      >
        <UserPlus className="w-4 h-4 mr-2" />
        Register
      </Button>
    </div>
  );
};

import { SignInButton, SignUpButton, UserButton, Show } from "@clerk/nextjs";
 import { Button } from "@/components/ui/button";
const Header = () => {
  return (
    <header className="w-full py-4">
      <div className="container mx-auto flex items-center justify-between">
        <h1 className="text-2xl font-bold">Prept</h1>
        <nav>
         <Show when="signed-out">
            <div className="flex gap-2">
              <SignInButton>
                <Button variant="outline">Sign In</Button>
              </SignInButton>
              <SignUpButton >
                <Button variant="golden">Sign Up</Button>
              </SignUpButton>
            </div>
            </Show>
            <Show when="signed-in">
              <UserButton/>
            </Show>
        </nav>
      </div>
    </header>
  );
};

export default Header;
import {
  useAuth,
  SignInButton
} from "@clerk/react";

import { MonsterListPage } from "./MonsterListPage";

export function MyMonstersPage() {
  const { isLoaded, isSignedIn, userId } = useAuth();

  if (!isLoaded) {
    return <p>Loading...</p>;
  }

  if (!isSignedIn || !userId) {
    return (
      <section>
        <p>Log in to view your monsters.</p>

        <SignInButton mode="modal">
          <button>Log In</button>
        </SignInButton>
      </section>
    );
  }
 
  // The userId is intentional. If the active account changes, the key will change and the component will re-render with the new account's monsters.
  return <MonsterListPage mine key={userId} />;
}
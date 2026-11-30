import {
  NavLink,
  Outlet,
} from "react-router";

import {
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/react";

export function AppLayout() {
  return (
    <>
      <header>
        <h1>Monster Manager</h1>

       <nav>
        <NavLink to="/monsters">
          Monsters
        </NavLink>

        <Show when="signed-out">
          
          <SignInButton mode="modal">
            <button>Log In</button>
          </SignInButton>

          <SignUpButton mode="modal">
            <button>Register</button>
          </SignUpButton>
        </Show>

        <Show when="signed-in">
          <NavLink to="/monsters/mine">
            My Monsters
          </NavLink>

          <UserButton />
        </Show>
      </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <p>Monster Manager</p>
      </footer>
    </>
  );
}
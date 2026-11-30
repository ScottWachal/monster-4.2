import { MonsterForm } from "../components/MonsterForm";
import { MonsterList } from "../components/MonsterList";
import { useMonsters } from "../hooks/useMonsters";
import "./MonsterListPage.css";
import {
  Show,
  SignInButton,
} from "@clerk/react";

export function MonsterListPage( { mine = false }: { mine?: boolean } ) {
  const {
    monsters,
    loading,
    error,
    addMonster,
    removeMonster,
  } = useMonsters(mine);

  return (
    <section className="monster-page">
      <h1>{mine ? "My Monsters" : "Monsters"}</h1>

      <Show when="signed-in">
        <MonsterForm onAdd={addMonster} />
      </Show>

      <Show when="signed-out">
        <section className="monster-form">
          <h2>Add Monster</h2>

          <p>You must be logged in to create a monster.</p>

          <SignInButton mode="modal">
            <button>Log In</button>
          </SignInButton>
        </section>
      </Show>
      
      {error && <p className="errors" role="alert">{error}</p>}

      <h2>Monster List</h2>
      {loading ? (
        <p>Loading monsters...</p>
      ) : (
        <MonsterList
          monsters={monsters}
          onRemove={removeMonster}
        />
      )}
    </section>
  );
}
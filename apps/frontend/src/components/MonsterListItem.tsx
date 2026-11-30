import { Link } from "react-router";
import type { Monster } from "../types/Monster";
import { useIsAdmin } from "../hooks/useIsAdmin";

interface MonsterListItemProps {
  monster: Monster;
  onRemove: (id: number) => Promise<boolean>;
}

export function MonsterListItem({ monster, onRemove }: MonsterListItemProps) {

  const isAdmin = useIsAdmin();

  return (
    <li className="monster-card">
      <Link to={`/monster/${monster.id}`}>
        {monster.name}
      </Link>

      <span> — Level {monster.level}</span>

      {isAdmin && (
        <button
          type="button"
          onClick={() => {
            void onRemove(monster.id);
          }}
        >
          Remove
        </button>
      )}

    </li>
  );
}
import { useState } from "react";
import { getRandomValue } from "./data";
import Entity from "./Entity";
import GameOver from "./GameOver";
import Logs from "./Logs";

function Game() {
  // ── States ──────────────────────────────────────────────
  const [monsterHealth, setMonsterHealth] = useState(100);
  const [playerHealth, setPlayerHealth] = useState(100);
  const [turnCount, setTurnCount]       = useState(0);
  const [logMessages, setLogMessages]   = useState([]);

  // ── Computed values ──────────────────────────────────────
  // Special attack available every 3 turns
  const specialAttackAvailable = turnCount % 3 === 0 && turnCount !== 0;

  // Game over conditions
  const playerDead  = playerHealth  <= 0;
  const monsterDead = monsterHealth <= 0;
  const isGameOver  = playerDead || monsterDead;

  // Game over title
  const gameOverTitle = playerDead && monsterDead
    ? "It's a draw!"
    : playerDead
    ? "You lost!"
    : "You won!";

  // ── Log helper ───────────────────────────────────────────
  const addLog = (isPlayer, isDamage, text) => {
    setLogMessages(prev => [{ isPlayer, isDamage, text }, ...prev]);
  };

  // ── Actions ──────────────────────────────────────────────

  // Attack: player deals 5–12, monster counter-attacks 8–15
  const attackMonster = () => {
    const playerDmg  = getRandomValue(5, 12);
    const monsterDmg = getRandomValue(8, 15);

    setMonsterHealth(prev => Math.max(0, prev - playerDmg));
    setPlayerHealth(prev  => Math.max(0, prev - monsterDmg));
    setTurnCount(prev => prev + 1);

    addLog(false, true, `Monster takes ${playerDmg} damages`);
    addLog(true,  true, `Player takes ${monsterDmg} damages`);
  };

  // Special attack: player deals 8–25, monster counter-attacks 8–15
  const specialAttack = () => {
    const playerDmg  = getRandomValue(8, 25);
    const monsterDmg = getRandomValue(8, 15);

    setMonsterHealth(prev => Math.max(0, prev - playerDmg));
    setPlayerHealth(prev  => Math.max(0, prev - monsterDmg));
    setTurnCount(prev => prev + 1);

    addLog(false, true, `Monster takes ${playerDmg} damages (special!)`);
    addLog(true,  true, `Player takes ${monsterDmg} damages`);
  };

  // Heal: player heals 8–20, monster still attacks 8–15
  const healPlayer = () => {
    const healAmount = getRandomValue(8, 20);
    const monsterDmg = getRandomValue(8, 15);

    setPlayerHealth(prev  => Math.min(100, prev + healAmount));
    setMonsterHealth(prev => Math.max(0,   prev - monsterDmg));
    setTurnCount(prev => prev + 1);

    addLog(true,  false, `Player heals for ${healAmount} life points`);
    addLog(false, true,  `Monster takes ${monsterDmg} damages`);
  };

  // Kill yourself: instant loss
  const killYourself = () => {
    setPlayerHealth(0);
    addLog(true, true, "Player gave up!");
  };

  // Restart: reset all states
  const restartGame = () => {
    setMonsterHealth(100);
    setPlayerHealth(100);
    setTurnCount(0);
    setLogMessages([]);
  };

  // ── Render ────────────────────────────────────────────────
  return (
    <div>
      {/* Health bars */}
      <Entity entityHealth={monsterHealth} entityName="Monster" />
      <Entity entityHealth={playerHealth}  entityName="Your" />

      {/* Game Over screen */}
      {isGameOver && (
        <GameOver title={gameOverTitle} restartGame={restartGame} />
      )}

      {/* Action buttons — hidden when game is over */}
      {!isGameOver && (
        <div className="container controls">
          <button onClick={attackMonster}>Attack</button>
          <button
            onClick={specialAttack}
            disabled={!specialAttackAvailable}
          >
            Special !
          </button>
          <button onClick={healPlayer}>Heal</button>
          <button onClick={killYourself}>Kill Yourself</button>
        </div>
      )}

      {/* Battle log */}
      {logMessages.length > 0 && <Logs logMessages={logMessages} />}
    </div>
  );
}

export default Game;
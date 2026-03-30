function GameOver({ title, restartGame }) {
  return (
    <div className="container">
      <h2>Game Over!</h2>
      <h3>{title}</h3>
      <button onClick={restartGame}>Start New Game</button>
    </div>
  );
}

export default GameOver;
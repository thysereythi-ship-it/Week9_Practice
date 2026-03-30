function Logs({ logMessages }) {
  return (
    <div className="container log">
      <h2>Battle Log</h2>
      <ul>
        {logMessages.map((log, index) => (
          <li
            key={index}
            className={
              log.isPlayer
                ? log.isDamage
                  ? "log--damage"   
                  : "log--heal"     
                : "log--monster"    
            }
          >
            {log.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Logs;
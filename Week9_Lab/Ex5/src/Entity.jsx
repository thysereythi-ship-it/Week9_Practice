function Entity({ entityHealth, entityName }) {
  const clampedHealth = Math.min(100, Math.max(0, entityHealth));

  return (
    <div className="container">
      <h2>{entityName} Health</h2>
      <div className="healthbar">
        <div
          className="healthbar__value"
          style={{ width: clampedHealth + "%" }}
        ></div>
      </div>
    </div>
  );
}

export default Entity;
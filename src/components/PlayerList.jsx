import players from "../../players.js";
import Player from "./Player.jsx";
function PlayerList() {
  return (
    <div className="players-card">
      {players.map((pl) => (
        <Player
          key={pl.name}
          name={pl.name}
          team={pl.team}
          nationality={pl.nationality}
          jerseyNumber={pl.jerseyNumber}
          age={pl.age}
          imageUrl={pl.imageUrl}
        />
      ))}
    </div>
  );
}

export default PlayerList;

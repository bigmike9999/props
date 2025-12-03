import React from "react";
import Player from "./Player";
import players from "./players";

const PlayersList = () => {
  const listContainerStyles = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "40px 20px",
    backgroundColor: "#f5f5f5",
    minHeight: "100vh"
  };

  return (
    <div style={listContainerStyles}>
      {players.map((player) => (
        <Player key={player.id} {...player} />
      ))}
    </div>
  );
};

export default PlayersList;

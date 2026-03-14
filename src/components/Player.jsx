import React from "react";
import { useState } from "react";

const Player = ({ name, symbol, isActive, onChangeName }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [playerName, setPlayerName] = useState(name);
  let playerNameElement = <span className="player-name">{playerName}</span>;
  let btnCaption = "Edit";

  if (isEditing) {
    playerNameElement = (
      <input
        type="text"
        required
        value={playerName}
        onChange={(e) => playerNameHandler(e)}
      ></input>
    );
    btnCaption = "Save";
  }

  const editClickHandler = () => {
    setIsEditing((prevIsEditing) => !prevIsEditing);

    if(isEditing) onChangeName(symbol, playerName);
  };
  const playerNameHandler = (e) => {
    setPlayerName(e.target.value);
  }

  return (
    <li className={isActive? 'active':undefined} >
      <span className="player">
        {playerNameElement}
        <span className="player-symbol">{symbol}</span>
        <button onClick={editClickHandler}>{btnCaption}</button>
      </span>
    </li>
  );
};

export default Player;

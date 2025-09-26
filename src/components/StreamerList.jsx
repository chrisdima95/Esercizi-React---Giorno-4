import React from "react";

const streamerArray = [
  { id: 1, nome: "Streamer1", categoria: "Gaming" },
  { id: 2, nome: "Streamer2", categoria: "Musica" },
  { id: 3, nome: "Streamer3", categoria: "Arte" },
];

const StreamerList = () => {
  if (streamerArray.length === 0) {
    return <div>Nessuno streamer disponibile</div>;
  }
  return (
    <ul>
      {streamerArray.map(streamer => (
        <li key={streamer.id}>{streamer.nome} - {streamer.categoria}</li>
      ))}
    </ul>
  );
};

export default StreamerList;

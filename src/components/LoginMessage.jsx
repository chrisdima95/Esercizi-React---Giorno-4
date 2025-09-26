import React from "react";

const LoginMessage = ({ isLoggedIn }) => (
  <div>
    {isLoggedIn ? "Bentornato utente!" : "Effettua il login"}
  </div>
);

export default LoginMessage;

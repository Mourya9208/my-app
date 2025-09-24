import React, { useState } from "react";
import Home from "./Home";
import SignIn from "./SignIn";

export default function App() {
  const [user, setUser] = useState(null);

  return user ? (
    <Home />
  ) : (
    <SignIn onSignIn={(u) => setUser(u)} />
  );
}

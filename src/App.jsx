import React, { useState } from "react";
import Landing from "./pages/landing.jsx";
import Profile from "./pages/profile.jsx";
import "./App.css";

export default function App() {
    const [isConnected, setIsConnected] = useState(false);
    const [connectedUser, setConnectedUser] = useState(null);

    const handleConnect = (user) => {
        setConnectedUser(user);
        setIsConnected(true);
    };

    const handleDisconnect = () => {
        setConnectedUser(null);
        setIsConnected(false);
    };

    return isConnected ? (
        <Profile onDisconnect={handleDisconnect} />
    ) : (
        <Landing onConnect={handleConnect} />
    );
}

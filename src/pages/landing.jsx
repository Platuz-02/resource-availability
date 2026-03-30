import React, { useState } from "react";
import { checkConnection } from "../lib/stellar.js";

export default function Landing({ onConnect }) {
    const [isLoading, setIsLoading] = useState(false);
    const [walletConnected, setWalletConnected] = useState(false);

    const handleConnect = async () => {
        setIsLoading(true);
        try {
            const user = await checkConnection();
            if (user) {
                setWalletConnected(true);
                onConnect(user);
            }
        } catch (error) {
            console.error("Connection failed:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div
            className="landing"
            style={{
                backgroundImage: "url(/bg.jpg)",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundAttachment: "fixed",
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
            }}
        >
            {/* Overlay for better text readability */}
            <div
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: "rgba(0, 0, 0, 0.5)",
                    zIndex: 1,
                }}
            ></div>

            {/* Navigation Bar */}
            <nav
                style={{
                    position: "relative",
                    zIndex: 2,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "1.5rem 3rem",
                    backgroundColor: "rgba(0, 0, 0, 0.3)",
                    backdropFilter: "blur(10px)",
                }}
            >
                <h1
                    style={{
                        color: "#ffffff",
                        margin: 0,
                        fontSize: "1.8rem",
                        fontWeight: "600",
                    }}
                >
                    Resource Availability
                </h1>

                <button
                    onClick={handleConnect}
                    disabled={isLoading}
                    style={{
                        padding: "0.75rem 1.5rem",
                        backgroundColor: "#1e90ff",
                        color: "#ffffff",
                        border: "none",
                        borderRadius: "6px",
                        fontSize: "1rem",
                        fontWeight: "600",
                        cursor: isLoading ? "default" : "pointer",
                        opacity: isLoading ? 0.7 : 1,
                        transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                        if (!isLoading) {
                            e.target.style.backgroundColor = "#1873cc";
                            e.target.style.transform = "translateY(-2px)";
                        }
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.backgroundColor = "#1e90ff";
                        e.target.style.transform = "translateY(0)";
                    }}
                >
                    {isLoading ? "Connecting..." : "Connect Wallet"}
                </button>
            </nav>

            {/* Hero Section */}
            <div
                style={{
                    position: "relative",
                    zIndex: 2,
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    padding: "2rem",
                }}
            >
                <div>
                    <h2
                        style={{
                            color: "#ffffff",
                            fontSize: "3.5rem",
                            fontWeight: "700",
                            marginBottom: "1rem",
                            textShadow: "0 4px 6px rgba(0, 0, 0, 0.3)",
                        }}
                    >
                        Manage Resources Efficiently
                    </h2>

                    <p
                        style={{
                            color: "#e0e0e0",
                            fontSize: "1.3rem",
                            marginBottom: "2rem",
                            maxWidth: "700px",
                            margin: "0 auto 2rem",
                            lineHeight: "1.6",
                        }}
                    >
                        Register, reserve, and manage your resources with ease using our blockchain-powered platform.
                    </p>

                    <p
                        style={{
                            color: "#b0b0b0",
                            fontSize: "1rem",
                            marginBottom: "2rem",
                        }}
                    >
                        Built on Stellar Soroban - Secure, Transparent, and Efficient
                    </p>

                    <button
                        onClick={handleConnect}
                        disabled={isLoading}
                        style={{
                            padding: "1rem 2.5rem",
                            backgroundColor: "#1e90ff",
                            color: "#ffffff",
                            border: "none",
                            borderRadius: "6px",
                            fontSize: "1.1rem",
                            fontWeight: "600",
                            cursor: isLoading ? "default" : "pointer",
                            opacity: isLoading ? 0.7 : 1,
                            transition: "all 0.3s ease",
                        }}
                        onMouseEnter={(e) => {
                            if (!isLoading) {
                                e.target.style.backgroundColor = "#1873cc";
                                e.target.style.transform = "translateY(-3px)";
                                e.target.style.boxShadow =
                                    "0 8px 16px rgba(30, 144, 255, 0.4)";
                            }
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.backgroundColor = "#1e90ff";
                            e.target.style.transform = "translateY(0)";
                            e.target.style.boxShadow = "none";
                        }}
                    >
                        {isLoading ? "Connecting..." : "Get Started"}
                    </button>
                </div>
            </div>
        </div>
    );
}

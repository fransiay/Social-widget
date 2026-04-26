import React, { useState, useEffect } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { FaInstagram, FaWhatsapp, FaFacebook } from "react-icons/fa";
import "./SocialWidget.css";

export default function SocialWidget() {
    const [qrValue, setQrValue] = useState("");
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const interval = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(interval);
    }, []);

    const socials = [
        {
            name: "Instagram",
            url: "https://instagram.com/tonprofil",
            icon: <FaInstagram />,
            color: "#E1306C",
        },
        {
            name: "WhatsApp",
            url: "https://wa.me/33600000000",
            icon: <FaWhatsapp />,
            color: "#25D366",
        },
        {
            name: "Facebook",
            url: "https://facebook.com/tonprofil",
            icon: <FaFacebook />,
            color: "#1877F2",
        },
    ];

    return (
        <div className="container fade-in">

            {/* HEADER */}
            <div className="header">
                <h1 className="title">Bienvenue</h1>

                <div className="clock">
                    <span>{time.toLocaleTimeString()}</span>
                    <small>{time.toLocaleDateString()}</small>
                </div>
            </div>

            {/* SOCIAL GRID */}
            <div className="grid">
                {socials.map((social, index) => (
                    <div key={index} className="card hover-card">

                        <div
                            className="icon"
                            style={{ backgroundColor: social.color }}
                        >
                            {social.icon}
                        </div>

                        <h2>{social.name}</h2>

                        <button
                            className="btn"
                            onClick={() => window.open(social.url, "_blank")}
                        >
                            Ouvrir
                        </button>

                        <button
                            className="btn secondary"
                            onClick={() => setQrValue(social.url)}
                        >
                            QR Code
                        </button>

                    </div>
                ))}
            </div>

            {/* QR POPUP */}
            {qrValue && (
                <div className="overlay">
                    <div className="popup scale-in">
                        <h2>Scannez le QR Code</h2>

                        <QRCodeCanvas value={qrValue} size={200} />

                        <button className="close" onClick={() => setQrValue("")}>
                            Fermer
                        </button>
                    </div>
                </div>
            )}

        </div>
    );
}

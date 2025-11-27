import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Formulario from "./formulario";

export default function Category() {
    const navigate = useNavigate();
    const [activeSection, setActiveSection] = useState("formulario");

    const goToHome = () => {
        navigate("/home");
    };

    const menuOptions = [
        { id: "formulario", label: "Formulario", icon: "📝" }
    ];

    return (
        <div style={{ 
            minHeight: "100vh",
            background: "radial-gradient(circle at 20% 50%, #1a1a1a 0%, #0a0a0a 50%), radial-gradient(circle at 80% 80%, #1a1a1a 0%, #0a0a0a 50%)",
            position: "relative",
            padding: "20px"
        }}>
            <style>{`
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                @keyframes slideInLeft {
                    from {
                        opacity: 0;
                        transform: translateX(-20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }
            `}</style>

            {/* Header */}
            <div style={{ 
                marginBottom: "20px",
                padding: "20px",
                background: "linear-gradient(135deg, rgba(26, 26, 26, 0.95) 0%, rgba(20, 20, 20, 0.95) 100%)",
                borderRadius: "15px",
                border: "1px solid #2d2d2d",
                boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)",
                backdropFilter: "blur(10px)",
                animation: "fadeIn 0.6s ease-out"
            }}>
                <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                }}>
                    <h2 style={{
                        color: "#d0d0d0",
                        margin: "0",
                        textShadow: "0 2px 10px rgba(255, 255, 255, 0.1), 0 0 20px rgba(208, 208, 208, 0.1)",
                        fontSize: "1.8rem"
                    }}>📋 Gestión de Categorías</h2>
                    <button 
                        onClick={goToHome} 
                        style={{ 
                            padding: "10px 20px", 
                            cursor: "pointer",
                            background: "linear-gradient(135deg, #4d4d4d 0%, #6d6d6d 100%)",
                            color: "#0a0a0a",
                            border: "none",
                            borderRadius: "8px",
                            fontWeight: "bold",
                            transition: "all 0.3s ease",
                            boxShadow: "0 4px 15px rgba(0, 0, 0, 0.5)"
                        }}
                        onMouseOver={(e) => {
                            e.target.style.transform = "translateY(-2px)";
                            e.target.style.background = "linear-gradient(135deg, #5d5d5d 0%, #7d7d7d 100%)";
                        }}
                        onMouseOut={(e) => {
                            e.target.style.transform = "translateY(0)";
                            e.target.style.background = "linear-gradient(135deg, #4d4d4d 0%, #6d6d6d 100%)";
                        }}
                    >
                        🏠 Volver a Home
                    </button>
                </div>
            </div>

            {/* Main Layout: Sidebar + Content */}
            <div style={{
                display: "flex",
                gap: "20px",
                maxWidth: "1400px",
                margin: "0 auto"
            }}>
                {/* Sidebar */}
                <div style={{
                    width: "250px",
                    flexShrink: 0,
                    background: "linear-gradient(135deg, rgba(26, 26, 26, 0.95) 0%, rgba(20, 20, 20, 0.95) 100%)",
                    borderRadius: "15px",
                    border: "1px solid #2d2d2d",
                    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)",
                    backdropFilter: "blur(10px)",
                    padding: "20px",
                    animation: "slideInLeft 0.6s ease-out",
                    height: "fit-content"
                }}>
                    <h3 style={{
                        color: "#d0d0d0",
                        marginTop: "0",
                        marginBottom: "20px",
                        fontSize: "1.1rem",
                        textTransform: "uppercase",
                        letterSpacing: "1px",
                        color: "#6d6d6d"
                    }}>
                        Opciones
                    </h3>
                    <div style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px"
                    }}>
                        {menuOptions.map((option) => (
                            <button
                                key={option.id}
                                onClick={() => setActiveSection(option.id)}
                                style={{
                                    padding: "15px 20px",
                                    background: activeSection === option.id 
                                        ? "linear-gradient(135deg, #4d4d4d 0%, #6d6d6d 100%)" 
                                        : "transparent",
                                    color: activeSection === option.id ? "#0a0a0a" : "#d0d0d0",
                                    border: activeSection === option.id 
                                        ? "1px solid #6d6d6d" 
                                        : "1px solid #3d3d3d",
                                    borderRadius: "10px",
                                    cursor: "pointer",
                                    transition: "all 0.3s ease",
                                    textAlign: "left",
                                    fontSize: "1rem",
                                    fontWeight: activeSection === option.id ? "bold" : "normal",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "12px",
                                    boxShadow: activeSection === option.id 
                                        ? "0 4px 15px rgba(0, 0, 0, 0.5)" 
                                        : "none"
                                }}
                                onMouseOver={(e) => {
                                    if (activeSection !== option.id) {
                                        e.target.style.background = "rgba(109, 109, 109, 0.1)";
                                        e.target.style.borderColor = "#4d4d4d";
                                    }
                                }}
                                onMouseOut={(e) => {
                                    if (activeSection !== option.id) {
                                        e.target.style.background = "transparent";
                                        e.target.style.borderColor = "#3d3d3d";
                                    }
                                }}
                            >
                                <span style={{ fontSize: "1.3rem" }}>{option.icon}</span>
                                <span>{option.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Content Area */}
                <div style={{
                    flex: 1,
                    minWidth: 0
                }}>
                    {activeSection === "formulario" && (
                        <div style={{
                            animation: "fadeIn 0.6s ease-out"
                        }}>
                            <Formulario />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

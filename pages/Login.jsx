import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [ email,setEmail ] = useState("");
    const [ password,setPassword ] = useState("");
    const [ error, setError] = useState("");
    const navigate = useNavigate();

    const sendUser = (e) => {
        e.preventDefault();
        setError("");
        
        if (email === "admin@gmail.com" && password === "123") {
            localStorage.setItem("token", "123");
            navigate("/home");
        } else {
            setError("Credenciales incorrectas");
            console.log("credenciales incorrectas")
        }
    }

    return (
        <div style={{
            minHeight: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: "radial-gradient(circle at 20% 50%, #1a1a1a 0%, #0a0a0a 50%), radial-gradient(circle at 80% 80%, #1a1a1a 0%, #0a0a0a 50%)",
            padding: "20px",
            position: "relative",
            overflow: "hidden"
        }}>
            {/* Efectos de fondo decorativos */}
            <div style={{
                position: "absolute",
                width: "500px",
                height: "500px",
                background: "radial-gradient(circle, rgba(109, 109, 109, 0.1) 0%, transparent 70%)",
                top: "-200px",
                left: "-200px",
                borderRadius: "50%"
            }}></div>
            <div style={{
                position: "absolute",
                width: "400px",
                height: "400px",
                background: "radial-gradient(circle, rgba(109, 109, 109, 0.08) 0%, transparent 70%)",
                bottom: "-150px",
                right: "-150px",
                borderRadius: "50%"
            }}></div>
            
            <div style={{
                background: "linear-gradient(135deg, rgba(26, 26, 26, 0.95) 0%, rgba(20, 20, 20, 0.95) 100%)",
                borderRadius: "20px",
                padding: "40px",
                boxShadow: "0 20px 60px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(109, 109, 109, 0.1) inset",
                width: "100%",
                maxWidth: "400px",
                border: "1px solid #2d2d2d",
                position: "relative",
                backdropFilter: "blur(10px)",
                animation: "fadeIn 0.6s ease-out"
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
                    @keyframes shimmer {
                        0% { background-position: -1000px 0; }
                        100% { background-position: 1000px 0; }
                    }
                `}</style>
                <div style={{
                    textAlign: "center",
                    marginBottom: "30px"
                }}>
                    <div style={{
                        fontSize: "3rem",
                        marginBottom: "10px",
                        filter: "drop-shadow(0 0 10px rgba(208, 208, 208, 0.2))"
                    }}>⚙️</div>
                    <h1 style={{
                        color: "#d0d0d0",
                        fontSize: "2.5rem",
                        fontWeight: "bold",
                        margin: "0 0 10px 0",
                        letterSpacing: "2px",
                        textShadow: "0 2px 10px rgba(255, 255, 255, 0.1), 0 0 20px rgba(208, 208, 208, 0.1)"
                    }}>SENATI</h1>
                    <p style={{
                        color: "#6d6d6d",
                        fontSize: "1rem",
                        margin: "0",
                        letterSpacing: "1px"
                    }}>Sistema de Gestión</p>
                </div>

                <form onSubmit={sendUser}>
                    <div style={{ marginBottom: "20px", position: "relative" }}>
                        <div style={{
                            position: "absolute",
                            left: "15px",
                            top: "50%",
                            transform: "translateY(-50%)",
                            color: "#6d6d6d",
                            fontSize: "1.2rem",
                            pointerEvents: "none"
                        }}>👤</div>
                        <input 
                            type="text" 
                            placeholder="Usuario" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            style={{
                                width: "100%",
                                padding: "15px 15px 15px 45px",
                                border: "2px solid #3d3d3d",
                                borderRadius: "10px",
                                fontSize: "1rem",
                                outline: "none",
                                transition: "all 0.3s ease",
                                boxSizing: "border-box",
                                background: "linear-gradient(135deg, #2d2d2d 0%, #252525 100%)",
                                color: "#d0d0d0",
                                boxShadow: "inset 0 2px 4px rgba(0, 0, 0, 0.3)"
                            }}
                            onFocus={(e) => {
                                e.target.style.borderColor = "#6d6d6d";
                                e.target.style.boxShadow = "inset 0 2px 4px rgba(0, 0, 0, 0.3), 0 0 0 3px rgba(109, 109, 109, 0.1)";
                            }}
                            onBlur={(e) => {
                                e.target.style.borderColor = "#3d3d3d";
                                e.target.style.boxShadow = "inset 0 2px 4px rgba(0, 0, 0, 0.3)";
                            }}
                            required
                        />
                    </div>

                    <div style={{ marginBottom: "25px", position: "relative" }}>
                        <div style={{
                            position: "absolute",
                            left: "15px",
                            top: "50%",
                            transform: "translateY(-50%)",
                            color: "#6d6d6d",
                            fontSize: "1.2rem",
                            pointerEvents: "none"
                        }}>🔒</div>
                        <input 
                            type="password" 
                            placeholder="Contraseña" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={{
                                width: "100%",
                                padding: "15px 15px 15px 45px",
                                border: "2px solid #3d3d3d",
                                borderRadius: "10px",
                                fontSize: "1rem",
                                outline: "none",
                                transition: "all 0.3s ease",
                                boxSizing: "border-box",
                                background: "linear-gradient(135deg, #2d2d2d 0%, #252525 100%)",
                                color: "#d0d0d0",
                                boxShadow: "inset 0 2px 4px rgba(0, 0, 0, 0.3)"
                            }}
                            onFocus={(e) => {
                                e.target.style.borderColor = "#6d6d6d";
                                e.target.style.boxShadow = "inset 0 2px 4px rgba(0, 0, 0, 0.3), 0 0 0 3px rgba(109, 109, 109, 0.1)";
                            }}
                            onBlur={(e) => {
                                e.target.style.borderColor = "#3d3d3d";
                                e.target.style.boxShadow = "inset 0 2px 4px rgba(0, 0, 0, 0.3)";
                            }}
                            required
                        />
                    </div>

                    {error && (
                        <div style={{
                            color: "#ff6b6b",
                            fontSize: "0.9rem",
                            marginBottom: "15px",
                            textAlign: "center",
                            padding: "10px",
                            background: "rgba(255, 107, 107, 0.1)",
                            borderRadius: "8px",
                            border: "1px solid rgba(255, 107, 107, 0.3)",
                            animation: "fadeIn 0.3s ease-out"
                        }}>
                            ⚠️ {error}
                        </div>
                    )}

                    <button 
                        type="submit"
                        style={{
                            width: "100%",
                            padding: "15px",
                            background: "linear-gradient(135deg, #4d4d4d 0%, #6d6d6d 100%)",
                            color: "#0a0a0a",
                            border: "none",
                            borderRadius: "10px",
                            fontSize: "1.1rem",
                            fontWeight: "bold",
                            cursor: "pointer",
                            transition: "all 0.3s ease",
                            boxShadow: "0 4px 15px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
                            position: "relative",
                            overflow: "hidden"
                        }}
                        onMouseOver={(e) => {
                            e.target.style.transform = "translateY(-2px) scale(1.02)";
                            e.target.style.boxShadow = "0 6px 25px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.15)";
                            e.target.style.background = "linear-gradient(135deg, #5d5d5d 0%, #7d7d7d 100%)";
                        }}
                        onMouseOut={(e) => {
                            e.target.style.transform = "translateY(0) scale(1)";
                            e.target.style.boxShadow = "0 4px 15px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1)";
                            e.target.style.background = "linear-gradient(135deg, #4d4d4d 0%, #6d6d6d 100%)";
                        }}
                    >
                        <span style={{ position: "relative", zIndex: 1 }}>🚀 Iniciar Sesión</span>
                    </button>
                </form>
            </div>
        </div>
    )

}
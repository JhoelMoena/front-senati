import { useNavigate } from "react-router-dom";

export default function Home() {
    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    }

    return (
        <div style={{
            minHeight: "100vh",
            padding: "40px 20px",
            background: "radial-gradient(circle at 20% 50%, #1a1a1a 0%, #0a0a0a 50%), radial-gradient(circle at 80% 80%, #1a1a1a 0%, #0a0a0a 50%)",
            position: "relative",
            overflow: "hidden"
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
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-10px); }
                }
            `}</style>
            <div style={{
                maxWidth: "800px",
                margin: "0 auto",
                background: "linear-gradient(135deg, rgba(26, 26, 26, 0.95) 0%, rgba(20, 20, 20, 0.95) 100%)",
                borderRadius: "20px",
                padding: "40px",
                boxShadow: "0 20px 60px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(109, 109, 109, 0.1) inset",
                border: "1px solid #2d2d2d",
                backdropFilter: "blur(10px)",
                animation: "fadeIn 0.6s ease-out"
            }}>
                <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "30px",
                    paddingBottom: "20px",
                    borderBottom: "1px solid #2d2d2d"
                }}>
                    <div>
                        <h2 style={{
                            color: "#d0d0d0",
                            margin: "0 0 5px 0",
                            fontSize: "2rem",
                            textShadow: "0 2px 10px rgba(255, 255, 255, 0.1), 0 0 20px rgba(208, 208, 208, 0.1)"
                        }}>🏠 Bienvenido a Home</h2>
                        <p style={{
                            color: "#6d6d6d",
                            margin: "0",
                            fontSize: "0.9rem"
                        }}>Panel de control principal</p>
                    </div>
                    <button 
                        onClick={logout}
                        style={{
                            padding: "12px 24px",
                            background: "linear-gradient(135deg, #4d4d4d 0%, #6d6d6d 100%)",
                            color: "#0a0a0a",
                            border: "none",
                            borderRadius: "10px",
                            fontSize: "1rem",
                            fontWeight: "bold",
                            cursor: "pointer",
                            transition: "transform 0.2s, box-shadow 0.2s, background 0.2s",
                            boxShadow: "0 4px 15px rgba(0, 0, 0, 0.5)"
                        }}
                        onMouseOver={(e) => {
                            e.target.style.transform = "translateY(-2px)";
                            e.target.style.boxShadow = "0 6px 20px rgba(0, 0, 0, 0.7)";
                            e.target.style.background = "linear-gradient(135deg, #5d5d5d 0%, #7d7d7d 100%)";
                        }}
                        onMouseOut={(e) => {
                            e.target.style.transform = "translateY(0)";
                            e.target.style.boxShadow = "0 4px 15px rgba(0, 0, 0, 0.5)";
                            e.target.style.background = "linear-gradient(135deg, #4d4d4d 0%, #6d6d6d 100%)";
                        }}
                    >
                        Cerrar Sesión
                    </button>
                </div>
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: "20px",
                    marginTop: "30px"
                }}>
                    <button
                        onClick={() => navigate("/category")}
                        style={{
                            padding: "25px",
                            background: "linear-gradient(135deg, #4d4d4d 0%, #6d6d6d 100%)",
                            color: "#0a0a0a",
                            border: "none",
                            borderRadius: "12px",
                            fontSize: "1.1rem",
                            fontWeight: "bold",
                            cursor: "pointer",
                            transition: "all 0.3s ease",
                            boxShadow: "0 4px 15px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
                            position: "relative",
                            overflow: "hidden"
                        }}
                        onMouseOver={(e) => {
                            e.target.style.transform = "translateY(-5px) scale(1.02)";
                            e.target.style.background = "linear-gradient(135deg, #5d5d5d 0%, #7d7d7d 100%)";
                            e.target.style.boxShadow = "0 8px 25px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.15)";
                        }}
                        onMouseOut={(e) => {
                            e.target.style.transform = "translateY(0) scale(1)";
                            e.target.style.background = "linear-gradient(135deg, #4d4d4d 0%, #6d6d6d 100%)";
                            e.target.style.boxShadow = "0 4px 15px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1)";
                        }}
                    >
                        <div style={{ fontSize: "2rem", marginBottom: "10px" }}>📁</div>
                        <div>Ver Categorías</div>
                    </button>
                </div>
            </div>
        </div>
    )

}
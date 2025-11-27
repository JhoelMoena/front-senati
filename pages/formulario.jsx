import { useState } from "react";

export default function Formulario() {
    const [formData, setFormData] = useState({
        nombre: "",
        marca: "",
        modelo: "",
        categoria: "",
        descripcion: "",
        precio_compra: "",
        precio_venta: "",
        stock_actual: "",
        stock_minimo: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Datos del formulario:", formData);
        // Aquí puedes agregar la lógica para enviar los datos
        alert("Formulario enviado correctamente");
        // Resetear formulario
        setFormData({
            nombre: "",
            marca: "",
            modelo: "",
            categoria: "",
            descripcion: "",
            precio_compra: "",
            precio_venta: "",
            stock_actual: "",
            stock_minimo: ""
        });
    };

    return (
        <div style={{
            padding: "30px",
            background: "linear-gradient(135deg, rgba(26, 26, 26, 0.95) 0%, rgba(20, 20, 20, 0.95) 100%)",
            borderRadius: "15px",
            border: "1px solid #2d2d2d",
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(109, 109, 109, 0.1) inset",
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
            `}</style>
            
            <h2 style={{
                color: "#d0d0d0",
                marginTop: "0",
                marginBottom: "25px",
                fontSize: "1.8rem",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                textShadow: "0 2px 10px rgba(255, 255, 255, 0.1), 0 0 20px rgba(208, 208, 208, 0.1)"
            }}>
                <span>📝</span> Formulario de Producto
            </h2>

            <form onSubmit={handleSubmit}>
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, 1fr)",
                    gap: "20px",
                    marginBottom: "20px"
                }}>
                    <div>
                        <label style={{
                            display: "block",
                            color: "#d0d0d0",
                            marginBottom: "8px",
                            fontSize: "0.9rem",
                            fontWeight: "500"
                        }}>
                            Nombre *
                        </label>
                        <input
                            type="text"
                            name="nombre"
                            value={formData.nombre}
                            onChange={handleChange}
                            placeholder="Nombre del producto"
                            required
                            style={{
                                width: "100%",
                                padding: "12px",
                                background: "linear-gradient(135deg, #2d2d2d 0%, #252525 100%)",
                                border: "2px solid #3d3d3d",
                                borderRadius: "8px",
                                color: "#d0d0d0",
                                fontSize: "1rem",
                                outline: "none",
                                transition: "all 0.3s ease",
                                boxSizing: "border-box",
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
                        />
                    </div>

                    <div>
                        <label style={{
                            display: "block",
                            color: "#d0d0d0",
                            marginBottom: "8px",
                            fontSize: "0.9rem",
                            fontWeight: "500"
                        }}>
                            Marca *
                        </label>
                        <input
                            type="text"
                            name="marca"
                            value={formData.marca}
                            onChange={handleChange}
                            placeholder="Marca del producto"
                            required
                            style={{
                                width: "100%",
                                padding: "12px",
                                background: "linear-gradient(135deg, #2d2d2d 0%, #252525 100%)",
                                border: "2px solid #3d3d3d",
                                borderRadius: "8px",
                                color: "#d0d0d0",
                                fontSize: "1rem",
                                outline: "none",
                                transition: "all 0.3s ease",
                                boxSizing: "border-box",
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
                        />
                    </div>

                    <div>
                        <label style={{
                            display: "block",
                            color: "#d0d0d0",
                            marginBottom: "8px",
                            fontSize: "0.9rem",
                            fontWeight: "500"
                        }}>
                            Modelo *
                        </label>
                        <input
                            type="text"
                            name="modelo"
                            value={formData.modelo}
                            onChange={handleChange}
                            placeholder="Modelo del producto"
                            required
                            style={{
                                width: "100%",
                                padding: "12px",
                                background: "linear-gradient(135deg, #2d2d2d 0%, #252525 100%)",
                                border: "2px solid #3d3d3d",
                                borderRadius: "8px",
                                color: "#d0d0d0",
                                fontSize: "1rem",
                                outline: "none",
                                transition: "all 0.3s ease",
                                boxSizing: "border-box",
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
                        />
                    </div>

                    <div>
                        <label style={{
                            display: "block",
                            color: "#d0d0d0",
                            marginBottom: "8px",
                            fontSize: "0.9rem",
                            fontWeight: "500"
                        }}>
                            Categoría *
                        </label>
                        <input
                            type="text"
                            name="categoria"
                            value={formData.categoria}
                            onChange={handleChange}
                            placeholder="Categoría del producto"
                            required
                            style={{
                                width: "100%",
                                padding: "12px",
                                background: "linear-gradient(135deg, #2d2d2d 0%, #252525 100%)",
                                border: "2px solid #3d3d3d",
                                borderRadius: "8px",
                                color: "#d0d0d0",
                                fontSize: "1rem",
                                outline: "none",
                                transition: "all 0.3s ease",
                                boxSizing: "border-box",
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
                        />
                    </div>

                    <div style={{ gridColumn: "1 / -1" }}>
                        <label style={{
                            display: "block",
                            color: "#d0d0d0",
                            marginBottom: "8px",
                            fontSize: "0.9rem",
                            fontWeight: "500"
                        }}>
                            Descripción
                        </label>
                        <textarea
                            name="descripcion"
                            value={formData.descripcion}
                            onChange={handleChange}
                            placeholder="Descripción del producto"
                            rows="3"
                            style={{
                                width: "100%",
                                padding: "12px",
                                background: "linear-gradient(135deg, #2d2d2d 0%, #252525 100%)",
                                border: "2px solid #3d3d3d",
                                borderRadius: "8px",
                                color: "#d0d0d0",
                                fontSize: "1rem",
                                outline: "none",
                                transition: "all 0.3s ease",
                                boxSizing: "border-box",
                                boxShadow: "inset 0 2px 4px rgba(0, 0, 0, 0.3)",
                                resize: "vertical",
                                fontFamily: "inherit"
                            }}
                            onFocus={(e) => {
                                e.target.style.borderColor = "#6d6d6d";
                                e.target.style.boxShadow = "inset 0 2px 4px rgba(0, 0, 0, 0.3), 0 0 0 3px rgba(109, 109, 109, 0.1)";
                            }}
                            onBlur={(e) => {
                                e.target.style.borderColor = "#3d3d3d";
                                e.target.style.boxShadow = "inset 0 2px 4px rgba(0, 0, 0, 0.3)";
                            }}
                        />
                    </div>

                    <div>
                        <label style={{
                            display: "block",
                            color: "#d0d0d0",
                            marginBottom: "8px",
                            fontSize: "0.9rem",
                            fontWeight: "500"
                        }}>
                            Precio de Compra *
                        </label>
                        <input
                            type="number"
                            name="precio_compra"
                            value={formData.precio_compra}
                            onChange={handleChange}
                            placeholder="0.00"
                            step="0.01"
                            min="0"
                            required
                            style={{
                                width: "100%",
                                padding: "12px",
                                background: "linear-gradient(135deg, #2d2d2d 0%, #252525 100%)",
                                border: "2px solid #3d3d3d",
                                borderRadius: "8px",
                                color: "#d0d0d0",
                                fontSize: "1rem",
                                outline: "none",
                                transition: "all 0.3s ease",
                                boxSizing: "border-box",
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
                        />
                    </div>

                    <div>
                        <label style={{
                            display: "block",
                            color: "#d0d0d0",
                            marginBottom: "8px",
                            fontSize: "0.9rem",
                            fontWeight: "500"
                        }}>
                            Precio de Venta *
                        </label>
                        <input
                            type="number"
                            name="precio_venta"
                            value={formData.precio_venta}
                            onChange={handleChange}
                            placeholder="0.00"
                            step="0.01"
                            min="0"
                            required
                            style={{
                                width: "100%",
                                padding: "12px",
                                background: "linear-gradient(135deg, #2d2d2d 0%, #252525 100%)",
                                border: "2px solid #3d3d3d",
                                borderRadius: "8px",
                                color: "#d0d0d0",
                                fontSize: "1rem",
                                outline: "none",
                                transition: "all 0.3s ease",
                                boxSizing: "border-box",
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
                        />
                    </div>

                    <div>
                        <label style={{
                            display: "block",
                            color: "#d0d0d0",
                            marginBottom: "8px",
                            fontSize: "0.9rem",
                            fontWeight: "500"
                        }}>
                            Stock Actual *
                        </label>
                        <input
                            type="number"
                            name="stock_actual"
                            value={formData.stock_actual}
                            onChange={handleChange}
                            placeholder="0"
                            min="0"
                            required
                            style={{
                                width: "100%",
                                padding: "12px",
                                background: "linear-gradient(135deg, #2d2d2d 0%, #252525 100%)",
                                border: "2px solid #3d3d3d",
                                borderRadius: "8px",
                                color: "#d0d0d0",
                                fontSize: "1rem",
                                outline: "none",
                                transition: "all 0.3s ease",
                                boxSizing: "border-box",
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
                        />
                    </div>

                    <div>
                        <label style={{
                            display: "block",
                            color: "#d0d0d0",
                            marginBottom: "8px",
                            fontSize: "0.9rem",
                            fontWeight: "500"
                        }}>
                            Stock Mínimo *
                        </label>
                        <input
                            type="number"
                            name="stock_minimo"
                            value={formData.stock_minimo}
                            onChange={handleChange}
                            placeholder="0"
                            min="0"
                            required
                            style={{
                                width: "100%",
                                padding: "12px",
                                background: "linear-gradient(135deg, #2d2d2d 0%, #252525 100%)",
                                border: "2px solid #3d3d3d",
                                borderRadius: "8px",
                                color: "#d0d0d0",
                                fontSize: "1rem",
                                outline: "none",
                                transition: "all 0.3s ease",
                                boxSizing: "border-box",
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
                        />
                    </div>
                </div>

                <div style={{
                    display: "flex",
                    gap: "15px",
                    justifyContent: "flex-end",
                    marginTop: "25px"
                }}>
                    <button
                        type="button"
                        onClick={() => setFormData({
                            nombre: "",
                            marca: "",
                            modelo: "",
                            categoria: "",
                            descripcion: "",
                            precio_compra: "",
                            precio_venta: "",
                            stock_actual: "",
                            stock_minimo: ""
                        })}
                        style={{
                            padding: "12px 24px",
                            background: "linear-gradient(135deg, #3d3d3d 0%, #4d4d4d 100%)",
                            color: "#d0d0d0",
                            border: "none",
                            borderRadius: "8px",
                            fontWeight: "bold",
                            fontSize: "1rem",
                            cursor: "pointer",
                            transition: "all 0.3s ease",
                            boxShadow: "0 4px 15px rgba(0, 0, 0, 0.5)"
                        }}
                        onMouseOver={(e) => {
                            e.target.style.transform = "translateY(-2px)";
                            e.target.style.background = "linear-gradient(135deg, #4d4d4d 0%, #5d5d5d 100%)";
                        }}
                        onMouseOut={(e) => {
                            e.target.style.transform = "translateY(0)";
                            e.target.style.background = "linear-gradient(135deg, #3d3d3d 0%, #4d4d4d 100%)";
                        }}
                    >
                        Limpiar
                    </button>
                    <button
                        type="submit"
                        style={{
                            padding: "12px 24px",
                            background: "linear-gradient(135deg, #4d4d4d 0%, #6d6d6d 100%)",
                            color: "#0a0a0a",
                            border: "none",
                            borderRadius: "8px",
                            fontWeight: "bold",
                            fontSize: "1rem",
                            cursor: "pointer",
                            transition: "all 0.3s ease",
                            boxShadow: "0 4px 15px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1)"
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
                        💾 Guardar Producto
                    </button>
                </div>
            </form>
        </div>
    );
}


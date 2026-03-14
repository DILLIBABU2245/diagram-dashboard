import React, { useState } from "react";

const components = [
    "Resistor",
    "Capacitor",
    "Diode",
    "Transistor"
];

function ComponentList() {

    const [selected, setSelected] = useState(null);

    return (
        <div style={{ width: "200px", marginLeft: "20px" }}>
            <h3>Components</h3>

            {components.map((item) => (
                <div
                    key={item}
                    onClick={() => setSelected(item)}
                    style={{
                        padding: "8px",
                        cursor: "pointer",
                        backgroundColor: selected === item ? "#ddd" : "white",
                        borderBottom: "1px solid #ccc"
                    }}
                >
                    {item}
                </div>
            ))}
        </div>
    );
}

export default ComponentList;
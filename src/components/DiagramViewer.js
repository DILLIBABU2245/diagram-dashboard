import React from "react";

function DiagramViewer({ image }) {

    if (!image) {
        return <div>No diagram uploaded</div>;
    }

    return (
        <div style={{ flex: 1 }}>
            <img src={image} alt="diagram" style={{ maxWidth: "100%" }} />
        </div>
    );
}

export default DiagramViewer;
import React, { useState } from "react";
import UploadBox from "../components/UploadBox";
import DiagramViewer from "../components/DiagramViewer";
import ComponentList from "../components/ComponentList";

function Dashboard() {

    const [image, setImage] = useState(null);

    return (
        <div style={{ padding: "20px" }}>

            <h2>Diagram Dashboard</h2>

            <UploadBox setImage={setImage} />

            <div style={{ display: "flex" }}>
                <DiagramViewer image={image} />
                <ComponentList />
            </div>

        </div>
    );
}

export default Dashboard;
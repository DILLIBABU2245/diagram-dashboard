import React from "react";

function UploadBox({ setImage }) {

    const handleUpload = (event) => {
        const file = event.target.files[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            setImage(imageUrl);
        }
    };

    return (
        <div style={{ marginBottom: "20px" }}>
            <input type="file" accept="image/png, image/jpeg" onChange={handleUpload} />
        </div>
    );
}

export default UploadBox;
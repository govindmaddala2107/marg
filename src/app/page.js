"use client";
import { useState } from "react";

export default function UploadFile() {
  const [file, setFile] = useState(null);

  const handleUpload = async () => {
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64Data = reader.result.split(",")[1];

      const res = await fetch("/api/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fileName: file.name,
          fileType: file.type,
          file: base64Data,
        }),
      });

      const data = await res.json();
      console.log(data);
    };

    reader.readAsDataURL(file);
  };

  return (
    <div>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={handleUpload}>Upload to S3</button>
    </div>
  );
}

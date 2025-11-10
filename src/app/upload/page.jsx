"use client";
import { useState } from "react";

export default function UploadPage() {
  const [file, setFile] = useState(null);

  // ⬇️ place your function here
  async function uploadFile(file) {
    const res = await fetch(`/api/s3url?fileName=${file.name}&fileType=${file.type}`);
    const { uploadUrl } = await res.json();

    await fetch(uploadUrl, {
      method: "PUT",
      body: file,
      headers: { "Content-Type": file.type },
    });

    alert("✅ File uploaded to S3 successfully!");
  }

  const handleSubmit = async () => {
    if (!file) return alert("Please choose a file first.");
    await uploadFile(file);
  };

  return (
    <div style={{ padding: "20px" }}>
      <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} />
      <button onClick={handleSubmit}>Upload to S3</button>
    </div>
  );
}

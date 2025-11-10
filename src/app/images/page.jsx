"use client";
import { useEffect, useState } from "react";

export default function ImagesPage() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    async function fetchImages() {
      const res = await fetch("/api/images");
      const data = await res.json();
      setImages(data.images || []);
    }
    fetchImages();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">🖼 Uploaded Images</h1>

      {images.length === 0 ? (
        <p>No images found in the bucket.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((img) => (
            <div key={img.key} className="border rounded-lg overflow-hidden">
              <img
                src={img.url}
                alt={img.key}
                className="w-full h-48 object-cover"
              />
              <p className="text-center text-sm p-2 truncate">{img.key}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

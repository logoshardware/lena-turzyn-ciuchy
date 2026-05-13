"use client";

import { useState } from "react";

export default function ImageUploader({
  onUpload,
}: {
  onUpload: (url: string) => void;
}) {
  const [loading, setLoading] = useState(false);

  const uploadImage = async (file: File) => {
    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    setLoading(false);

    if (data.secure_url) {
      onUpload(data.secure_url);
    }
  };

  return (
    <div className="p-4 border border-white/10 rounded-2xl bg-white/5">
      <input
        type="file"
        accept="image/*"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) uploadImage(file);
        }}
      />

      {loading && (
        <p className="text-sm text-zinc-400 mt-2">
          Uploading...
        </p>
      )}
    </div>
  );
}
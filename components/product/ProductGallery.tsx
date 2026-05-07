"use client";

import { useState } from "react";

export default function ProductGallery({ images }: any) {
  const [main, setMain] = useState(images[0]);

  return (
    <div>
      <img
        src={main}
        className="w-full h-[520px] object-cover rounded-3xl"
      />

      <div className="flex gap-3 mt-4">
        {images.map((img: string, i: number) => (
          <img
            key={i}
            src={img}
            onClick={() => setMain(img)}
            className="w-16 h-16 rounded-xl object-cover cursor-pointer border"
          />
        ))}
      </div>
    </div>
  );
}
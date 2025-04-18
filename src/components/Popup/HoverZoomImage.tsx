import React, { useRef } from "react";
import Image, { ImageProps } from "next/image";

type HoverZoomImageProps = ImageProps & {
  scaleAmount?: number;
  translateAmount?: number;
  strength?: "light" | "medium" | "strong";
};

const HoverZoomImage: React.FC<HoverZoomImageProps> = ({
  scaleAmount = 1.05,
  translateAmount = 20,
  strength = "medium",
  ...props
}) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const frameRef = useRef<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (!imgRef.current) return;

    const { left, top, width, height } =
      e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;

    let factor = 1;
    if (strength === "light") factor = 0.5;
    if (strength === "strong") factor = 1.5;

    const translateX = x * translateAmount * factor;
    const translateY = y * translateAmount * factor;

    // Hủy frame cũ nếu có
    if (frameRef.current) cancelAnimationFrame(frameRef.current);

    frameRef.current = requestAnimationFrame(() => {
      imgRef.current!.style.transform = `scale(${scaleAmount}) translate(${translateX}px, ${translateY}px)`;
    });
  };

  const handleMouseLeave = () => {
    if (!imgRef.current) return;

    // Reset transition để không delay khi vừa hover nhanh
    imgRef.current.style.transition = "none";
    imgRef.current.style.transform = "scale(1) translate(0, 0)";

    // Force reflow => buộc trình duyệt tính lại style ngay lập tức
    void imgRef.current.offsetWidth;

    // Sau đó apply lại transition mượt
    imgRef.current.style.transition = "transform 100ms ease-out";
  };

  return (
    <div
      className="overflow-hidden relative group cursor-zoom-in"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <Image
        ref={imgRef}
        {...props}
        alt={props.alt || "Image"}
        className={`transition-transform duration-300 ease-out ${
          props.className || ""
        }`}
      />
    </div>
  );
};

export default HoverZoomImage;

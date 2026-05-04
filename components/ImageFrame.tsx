import Image from "next/image";

type ImageFrameProps = {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
};

export function ImageFrame({ src, alt, className = "", imageClassName = "", priority }: ImageFrameProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className={`object-cover ${imageClassName}`}
      />
    </div>
  );
}

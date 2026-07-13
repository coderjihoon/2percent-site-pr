import Image from "next/image";

type MediaFrameProps = {
  label: string;
  className?: string;
  image?: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
  };
  fillImage?: boolean;
  sizes?: string;
};

export default function MediaFrame({
  label,
  className = "",
  image,
  fillImage = false,
  sizes = "(max-width: 1023px) 100vw, 360px",
}: MediaFrameProps) {
  return (
    <div
      className={`relative overflow-hidden border border-border bg-background ${
        image ? "" : "aspect-[4/3]"
      } ${className}`}
      aria-label={`${label} 이미지 영역`}
    >
      {image ? (
        fillImage ? (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={sizes}
            className="object-cover"
          />
        ) : (
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width ?? 1600}
            height={image.height ?? 1200}
            sizes={sizes}
            className="block h-auto w-full"
          />
        )
      ) : (
        <>
          <div
            className="absolute inset-0 bg-[linear-gradient(135deg,transparent_49.8%,rgba(239,68,68,0.28)_50%,transparent_50.2%)]"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 top-1/2 border-t border-border"
            aria-hidden="true"
          />
          <div
            className="absolute inset-y-0 left-1/2 border-l border-border"
            aria-hidden="true"
          />
          <div className="relative flex h-full flex-col justify-between p-5 text-xs font-medium uppercase tracking-[0.16em]">
            <span className="text-accent">{label}</span>
            <span className="self-end text-foreground-subtle">Image pending</span>
          </div>
        </>
      )}
    </div>
  );
}

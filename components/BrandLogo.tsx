import Image from 'next/image';

/** Lutakko.info brand mark (public/logo.png, rendered from public/logo.svg). */
export default function BrandLogo({ size = 40, className = '' }: { size?: number; className?: string }) {
  return (
    <Image
      src="/logo.png"
      alt=""
      aria-hidden
      width={size}
      height={size}
      priority
      className={`shrink-0 select-none ${className}`}
    />
  );
}

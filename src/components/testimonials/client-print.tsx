import Image from 'next/image';

type ClientPrintProps = {
  src: string;
  alt: string;
  priority?: boolean;
};

export function ClientPrint({ src, alt, priority }: ClientPrintProps) {
  return (
    <span className="client-print">
      <Image src={src} alt={alt} width={300} height={300} priority={priority} unoptimized />
    </span>
  );
}

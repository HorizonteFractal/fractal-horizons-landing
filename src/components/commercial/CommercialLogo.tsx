/** Normalize the source artwork's measured ellipse without changing the shared PNG. */
export function CommercialLogo({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`commercial-logo relative block aspect-square shrink-0 overflow-hidden rounded-full ${className}`}>
      <span className="commercial-logo-artwork absolute overflow-hidden rounded-full">
        <img src="/horizonte-fractal-logo.png" alt="" width={2000} height={2000} decoding="async" className="block h-full w-full object-cover" />
      </span>
    </span>
  );
}
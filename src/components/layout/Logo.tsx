export function Logo({ height = 48 }: { height?: number }) {
  return (
    <img
      src="/images/imala-logo.png"
      alt="Imala"
      width={851}
      height={498}
      className="block shrink-0"
      style={{ height, width: "auto" }}
    />
  );
}
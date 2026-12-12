// Transisi halaman pakai CSS supaya konten hasil render server langsung terlihat tanpa menunggu JavaScript.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}

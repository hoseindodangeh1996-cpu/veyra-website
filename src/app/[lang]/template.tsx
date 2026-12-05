/** Re-mounts on every navigation → soft page-in transition (CSS only). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}

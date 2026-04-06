import Navbar from "@/components/Navbar";

export default function SectionPageShell({ children }) {
  return (
    <main className="min-h-screen">
      <Navbar />
      {children}
    </main>
  );
}

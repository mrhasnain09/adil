export default function Navbar() {
  return (
    <nav className="absolute top-6 right-10 flex space-x-6 text-lg font-semibold">
      <a href="/" className="hover:text-yellow-400 transition">Home</a>
      <a href="/about" className="hover:text-yellow-400 transition">About</a>
      <a href="/contact" className="hover:text-yellow-400 transition">Contact</a>
    </nav>
  );
}

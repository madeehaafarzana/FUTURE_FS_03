export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-6">
      <h1 className="text-2xl font-bold text-green-500">Spotify</h1>
      <ul className="hidden md:flex gap-6 text-gray-300">
        <li className="hover:text-white cursor-pointer">Premium</li>
        <li className="hover:text-white cursor-pointer">Support</li>
        <li className="hover:text-white cursor-pointer">Download</li>
      </ul>
    </nav>
  );
}

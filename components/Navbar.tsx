export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-12 py-6">
      <div className="text-xl font-bold">Ⓜ</div>

      <ul className="flex gap-8 px-10 py-3 rounded-full border border-white/20 backdrop-blur">
        {["Home", "About me", "Services", "My Work", "Journey", "Contact me"].map(
          (item) => (
            <li
              key={item}
              className="text-sm hover:text-primary cursor-pointer"
            >
              {item}
            </li>
          )
        )}
      </ul>

      <button className="border border-white/30 px-4 py-2 rounded-full">
        Contact ↗
      </button>
    </nav>
  );
}

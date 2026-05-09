export default function Projects() {
  return (
    <section className="mt-40 px-12 text-center">
      <p className="text-purple-400">My Portfolio</p>
      <h2 className="text-4xl font-serif">My Projects</h2>

      <div className="flex justify-center gap-4 mt-8">
        {["All", "Web Development", "Machine Learning"].map((item) => (
          <button
            key={item}
            className="px-6 py-2 border border-white/30 rounded-full"
          >
            {item}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-8 mt-16">
        <div className="h-56 border border-white/20 rounded-xl bg-white/5" />
        <div className="h-56 border border-white/20 rounded-xl bg-white/5" />
      </div>
    </section>
  );
}

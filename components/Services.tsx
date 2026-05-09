export default function Services() {
  return (
    <section className="mt-40 px-12 text-center">
      <p className="text-purple-400">What I offer</p>
      <h2 className="text-4xl font-serif">My Services</h2>

      <div className="grid md:grid-cols-3 gap-8 mt-16">
        {["Web Development", "Machine Learning", "Software Developer"].map(
          (item) => (
            <div
              key={item}
              className="p-8 border border-white/20 rounded-2xl bg-white/5"
            >
              <h3 className="text-xl font-semibold">{item}</h3>
              <p className="text-white/60 mt-3 text-sm">
                Clean, scalable and professional solutions.
              </p>
              <p className="mt-4 text-purple-400">Read more →</p>
            </div>
          )
        )}
      </div>
    </section>
  );
}

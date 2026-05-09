export default function Journey() {
  return (
    <section className="mt-40 px-12">
      <h2 className="text-4xl font-serif text-center">
        Education & Experience
      </h2>

      <div className="grid md:grid-cols-2 gap-12 mt-16">
        <div>
          <h3 className="text-purple-400 mb-4">Education</h3>
          <Card title="B.Tech CSE" sub="AKTU | 2022–2026" />
          <Card title="Class XII" sub="ICSE | 90%" />
        </div>

        <div>
          <h3 className="text-purple-400 mb-4">Experience</h3>
          <Card title="Full Stack Developer" sub="Algoforge Studios" />
          <Card title="MERN Developer" sub="The ProEducator" />
        </div>
      </div>
    </section>
  );
}

function Card({ title, sub }: any) {
  return (
    <div className="p-6 border border-white/20 rounded-xl bg-white/5 mb-4">
      <h4 className="font-semibold">{title}</h4>
      <p className="text-white/60 text-sm">{sub}</p>
    </div>
  );
}

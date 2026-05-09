import Image from "next/image";

export default function About() {
  return (
    <section className="mt-40 px-12">
      <h2 className="text-4xl text-center font-serif">About me</h2>

      <div className="grid md:grid-cols-2 gap-12 mt-16 items-center">
        <Image
          src="/profile.jpg"
          alt="about"
          width={400}
          height={400}
          className="rounded-2xl"
        />

        <div>
          <p className="text-white/70 mb-8">
            MERN stack developer focused on building scalable web apps and
            machine learning solutions.
          </p>

          <div className="grid sm:grid-cols-3 gap-6">
            {[
              ["Languages", "HTML, CSS, JS, MERN, Next"],
              ["Education", "B.Tech CSE"],
              ["Projects", "5+ Projects"],
            ].map(([title, desc]) => (
              <div
                key={title}
                className="p-6 border border-white/20 rounded-xl bg-white/5"
              >
                <h4 className="font-semibold">{title}</h4>
                <p className="text-sm text-white/60 mt-2">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

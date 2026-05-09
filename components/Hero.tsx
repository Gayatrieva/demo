import Image from "next/image";

export default function Hero() {
  return (
    <section className="flex flex-col items-center text-center mt-24">
      <Image
        src="/profile.jpg"
        alt="profile"
        width={120}
        height={120}
        className="rounded-full border-4 border-primary"
      />

      <p className="mt-4">
        Hi! Im <span className="text-primary">Samiya</span> 👋
      </p>

      <h1 className="mt-6 text-5xl font-serif">
        Full Stack web developer
      </h1>

      <p className="mt-4 text-white/70 max-w-xl">
        I am Full Stack developer with Machine Learning and problem solving
        skills due to DSA in JAVA.
      </p>

      <div className="flex gap-4 mt-8">
        <button className="px-6 py-3 rounded-full bg-gradient-to-r from-primary to-secondary">
          Contact me →
        </button>

        <button className="px-6 py-3 rounded-full bg-white text-black">
          Download Resume ⬇
        </button>
      </div>
    </section>
  );
}

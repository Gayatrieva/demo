export default function Contact() {
  return (
    <section className="mt-40 px-12 text-center">
      <p className="text-purple-400">Connect with me</p>
      <h2 className="text-4xl font-serif">Get in Touch</h2>

      <form className="max-w-2xl mx-auto mt-12 space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <input className="input" placeholder="Enter your name" />
          <input className="input" placeholder="Enter your email" />
        </div>
        <textarea className="input h-40" placeholder="Your message" />
        <button className="px-8 py-3 rounded-full bg-gradient-to-r from-purple-500 to-orange-400">
          Submit →
        </button>
      </form>
    </section>
  );
}

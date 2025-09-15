export default function Page() {
  const projects = [
    { id: 1, title: "Project One", description: "Responsive portfolio site", link: "#" },
    { id: 2, title: "Project Two", description: "E-commerce UI with Next.js", link: "#" },
    { id: 3, title: "Project Three", description: "Blog with markdown support", link: "#" },
  ];

  return (
    <main className="min-h-screen bg-red-50 text-gray-900 font-sans">
      {/* HEADER */}
      <header className="max-w-6xl mx-auto p-6 flex items-center justify-between">
        <h1 className="text-xl font-bold">M.F</h1>
        <nav className="hidden md:flex gap-6 text-sm">
          <a href="#about" className="hover:underline">About</a>
          <a href="#projects" className="hover:underline">Projects</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </nav>
      </header>

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1">
          <p className="text-sm uppercase text-indigo-600 font-semibold">Frontend Developer</p>
          <h2 className="mt-4 text-4xl font-extrabold">Hi, I’m M.F</h2>
          <p className="mt-4 text-gray-700 max-w-xl">
            I build fast, modern and responsive websites with Next.js and Tailwind CSS.
          </p>
          <div className="mt-6 flex gap-4">
            <a href="#projects" className="px-5 py-3 bg-indigo-600 text-white rounded-lg shadow">See projects</a>
            <a href="#contact" className="px-5 py-3 border rounded-lg">Contact me</a>
          </div>
        </div>

        <div className="flex-1 flex justify-center">
          {/* Apni image `public/me.jpg` me rakho */}
          <img
            src="/me.jpg"
            alt="M.F"
            className="w-56 h-56 rounded-2xl shadow-lg object-cover"
          />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h3 className="text-2xl font-bold">About me</h3>
          <p className="mt-4 text-gray-700">
            I am a frontend developer skilled in React, Next.js, TypeScript, and Tailwind.
            I love building clean, responsive websites and I’m open to freelance work and collaborations.
          </p>
          <ul className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            <li className="p-4 bg-gray-50 rounded">React</li>
            <li className="p-4 bg-gray-50 rounded">Next.js</li>
            <li className="p-4 bg-gray-50 rounded">TypeScript</li>
            <li className="p-4 bg-gray-50 rounded">Tailwind CSS</li>
          </ul>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="max-w-6xl mx-auto px-6 py-16">
        <h3 className="text-2xl font-bold">Selected projects</h3>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((p) => (
            <article key={p.id} className="p-6 bg-white rounded-lg shadow hover:shadow-md transition">
              <h4 className="font-semibold">{p.title}</h4>
              <p className="mt-2 text-gray-600 text-sm">{p.description}</p>
              <a href={p.link} className="mt-4 inline-block text-indigo-600 text-sm">View →</a>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-indigo-50 py-16">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h3 className="text-2xl font-bold">Get in touch</h3>
          <form className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <input placeholder="Your name" className="p-3 rounded border" />
            <input placeholder="Your email" className="p-3 rounded border" />
            <textarea placeholder="Message" className="col-span-1 md:col-span-2 p-3 rounded border h-32" />
            <button type="submit" className="col-span-1 md:col-span-2 px-6 py-3 bg-indigo-600 text-white rounded">
              Send message
            </button>
          </form>
          <p className="mt-4 text-sm text-gray-600">
            Or email me directly: <a href="mailto:mehwishfiaz6226@gmail.com" className="text-indigo-600">mehwishfiaz6226@gmail.com</a>
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} M.F — Built with Next.js 15 & Tailwind CSS
        </div>
      </footer>
    </main>
  );
}
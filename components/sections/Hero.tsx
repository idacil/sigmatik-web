export default function Hero() {
  return (
    <section className="flex min-h-[80vh] items-center justify-between px-16">
      <div className="max-w-2xl">
        <p className="mb-4 font-semibold text-blue-500">
            Preparación BUAP e IPN
        </p>

        <h1 className="text-5xl font-bold leading-tight md:text-7xl">
            Prepárate para ingresar a la universidad de tus sueños.
        </h1>

        <p className="mb-8 text-xl text-gray-400">
            Cursos especializados para exámenes de admisión con modalidad
            presencial, híbrida y en línea.
        </p>

        <div className="flex gap-4">
            <a
              href="https://wa.me/5215663732054?text=Hola,%20me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n%20sobre%20los%20cursos%20de%20preparaci%C3%B3n%20de%20Sigmatik."
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-blue-600 px-6 py-3 text-white transition hover:bg-blue-700"
            >
              Inscribirme
            </a>

            <a
              href="#courses"
              className="rounded-xl border border-white px-6 py-3 transition hover:bg-white hover:text-black"
            >
              Ver cursos
            </a>
        </div>
    </div>

    <div className="h-[500px] w-[500px] rounded-full bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 opacity-80 blur-3xl"></div>
    </section>
  );
}
export default function Hero() {
  return (
    <section className="flex min-h-[80vh] items-center justify-between px-16">
      <div className="max-w-2xl">
        <p className="mb-4 font-semibold text-blue-500">
            Preparación BUAP e IPN
        </p>

        <h1 className="mb-6 text-7xl font-bold leading-tight">
            Prepárate para ingresar a la universidad de tus sueños.
        </h1>

        <p className="mb-8 text-xl text-gray-400">
            Cursos especializados para exámenes de admisión con modalidad
            presencial, híbrida y en línea.
        </p>

        <div className="flex gap-4">
            <button className="rounded-xl bg-blue-600 px-6 py-3 text-white">
            Inscribirme
            </button>

            <button className="rounded-xl border border-gray-600 px-6 py-3">
            Ver cursos
            </button>
        </div>
    </div>

    <div className="h-[500px] w-[500px] rounded-full bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 opacity-80 blur-3xl"></div>
    </section>
  );
}
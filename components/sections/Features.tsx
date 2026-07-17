export default function Features() {
  const features = [
    {
      icon: "📚",
      title: "Profesores especializados",
      description:
        "Aprende con docentes con experiencia en exámenes de admisión.",
    },
    {
      icon: "🎯",
      title: "Simuladores de examen",
      description:
        "Practica con evaluaciones similares a las oficiales.",
    },
    {
      icon: "💻",
      title: "Modalidad híbrida",
      description:
        "Estudia presencialmente o desde cualquier lugar.",
    },
    {
      icon: "📈",
      title: "Seguimiento personalizado",
      description:
        "Monitoreamos tu progreso durante todo el curso.",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-8 py-24">
      <div className="mb-12 text-center">
        <p className="mb-2 text-blue-500 font-semibold">
          ¿Por qué elegir Sigmatik?
        </p>

        <h2 className="text-5xl font-bold">
          Nuestro apoyo se convierte en tus resultados.
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="rounded-3xl border border-gray-800 bg-gray-900/50 p-6 transition hover:scale-105"
          >
            <div className="mb-4 text-4xl">{feature.icon}</div>

            <h3 className="mb-3 text-xl font-semibold">
              {feature.title}
            </h3>

            <p className="text-gray-400">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
export default function Methodology() {
  const methods = [
    {
      icon: "🎯",
      title: "Simuladores semanales",
      description:
        "Cada materia incluye exámenes semanales para reforzar los conocimientos adquiridos.",
    },
    {
      icon: "🎥",
      title: "Clases grabadas",
      description:
        "Accede a todas las sesiones en cualquier momento y estudia a tu ritmo.",
    },
    {
      icon: "📚",
      title: "Material complementario",
      description:
        "Recibe presentaciones, ejercicios y recursos adicionales.",
    },
    {
      icon: "👨‍🏫",
      title: "Profesores especializados",
      description:
        "Aprende con docentes experimentados en exámenes de admisión.",
    },
  ];

  return (
    <section
      id="methodology"
      className="mx-auto max-w-7xl px-8 py-24"
    >
      <div className="mb-12 text-center">
        <p className="mb-2 font-semibold text-blue-500">
          Nuestra metodología
        </p>

        <h2 className="text-5xl font-bold">
          Una preparación diseñada para el éxito
        </h2>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {methods.map((method) => (
          <div
            key={method.title}
            className="rounded-3xl border border-gray-800 bg-gray-900/50 p-8 text-center transition hover:scale-105"
          >
            <div className="mb-5 text-5xl">{method.icon}</div>

            <h3 className="mb-4 text-2xl font-bold">
              {method.title}
            </h3>

            <p className="text-gray-400">
              {method.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
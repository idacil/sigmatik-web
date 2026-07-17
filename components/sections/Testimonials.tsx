const stats = [
  {
    number: "+500",
    label: "Alumnos preparados",
  },
  {
    number: "92%",
    label: "Tasa de aceptación",
  },
  {
    number: "5+",
    label: "Años de experiencia",
  },
];

const testimonials = [
  {
    name: "Alumno de Medicina",
    career: "Medicina BUAP",
    text: "Gracias a Sigmatik logré ingresar a la carrera que soñaba.",
  },
  {
    name: "Alumno de Ingeniería",
    career: "Ingeniería BUAP",
    text: "Los simuladores semanales me ayudaron muchísimo.",
  },
  {
    name: "Alumno de Preparatoria",
    career: "Preparatoria BUAP",
    text: "Las clases grabadas y el material hicieron la diferencia.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="mx-auto max-w-7xl px-8 py-24"
    >

      <div className="mb-16 text-center">

        <p className="mb-2 font-semibold text-blue-500">
          Resultados comprobados
        </p>

        <h2 className="text-5xl font-bold">
          Historias de éxito
        </h2>
    <p className="mx-auto mt-4 max-w-3xl text-lg text-gray-400">
    Durante años hemos acompañado a cientos de estudiantes en su camino
    hacia la BUAP. </p>

      </div>

      <div className="mb-20 grid gap-8 md:grid-cols-3">

        {stats.map((stat) => (

          <div
            key={stat.label}
            className="rounded-3xl border border-gray-800 bg-gray-900/50 p-8 text-center"
          >

            <h3 className="mb-3 text-6xl font-bold text-blue-400">
              {stat.number}
            </h3>

            <p className="text-gray-400">
              {stat.label}
            </p>

          </div>

        ))}

      </div>

      <div className="grid gap-8 md:grid-cols-3">

        {testimonials.map((testimonial) => (

          <div
            key={testimonial.name}
            className="rounded-3xl border border-gray-800 bg-gray-900/50 p-8"
          >

            <div className="mb-5 text-3xl tracking-wide">
              ⭐⭐⭐⭐⭐
            </div>

            <p className="mb-6 text-gray-300 italic">
              "{testimonial.text}"
            </p>

            <h4 className="font-bold">
              {testimonial.name}
            </h4>

            <p className="text-sm text-blue-400">
              {testimonial.career}
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}
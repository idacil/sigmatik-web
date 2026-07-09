export default function Stats() {
  return (
    <section className="mx-auto grid max-w-7xl grid-cols-4 gap-8 px-8 py-16">
      <div>
        <h2 className="text-4xl font-bold text-blue-500">+1500</h2>
        <p className="text-gray-400">Alumnos preparados</p>
      </div>

      <div>
        <h2 className="text-4xl font-bold text-pink-500">95%</h2>
        <p className="text-gray-400">Aprobación</p>
      </div>

      <div>
        <h2 className="text-4xl font-bold text-purple-500">7+</h2>
        <p className="text-gray-400">Años de experiencia</p>
      </div>

      <div>
        <h2 className="text-4xl font-bold text-cyan-500">Híbrido</h2>
        <p className="text-gray-400">Presencial y online</p>
      </div>
    </section>
  );
}
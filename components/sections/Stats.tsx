export default function Stats() {
  return (
    <section className="mx-6 mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:mx-10 md:grid-cols-4">
      <div>
        <h2 className="text-3xl font-bold text-blue-500 md:text-4xl">+1500</h2>
        <p className="text-gray-400">Alumnos preparados</p>
      </div>

      <div>
        <h2 className="text-3xl font-bold text-pink-500 md:text-4xl">95%</h2>
        <p className="text-gray-400">Aprobación</p>
      </div>

      <div>
        <h2 className="text-3xl font-bold text-purple-500 md:text-4xl">7+</h2>
        <p className="text-gray-400">Años de experiencia</p>
      </div>

      <div>
        <h2 className="text-3xl font-bold text-cyan-500 md:text-4xl">Híbrido</h2>
        <p className="text-gray-400">Presencial y online</p>
      </div>
    </section>
  );
}
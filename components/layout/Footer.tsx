export default function Footer() {
  return (
    <footer
      id="contact"
      className="mt-24 border-t border-gray-800 bg-black"
    >

      <div className="mx-auto grid max-w-7xl gap-12 px-8 py-16 md:grid-cols-3">

        <div>

          <h3 className="mb-4 text-3xl font-bold text-white">
            Sigmatik
          </h3>

          <p className="text-gray-400">
            Nuestro apoyo se convierte en tus resultados.
          </p>

        </div>

        <div>

          <h4 className="mb-4 text-lg font-semibold">
            Contacto
          </h4>

          <ul className="space-y-3 text-gray-400">

            <li>📍 Puebla, México</li>

            <li>
                <a
                    href="https://wa.me/5215663732054"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-blue-400"
                >
                    📞 WhatsApp 56 63 73 20 54
                </a>
                </li>

            <li>✉️ sigmatik01@gmail.com</li>

          </ul>

        </div>

        <div>

          <h4 className="mb-4 text-lg font-semibold">
            Cursos
          </h4>

          <ul className="space-y-3 text-gray-400">

            <li>BUAP Preparatoria</li>

            <li>Medicina</li>

            <li>Ingeniería</li>

            <li>Licenciaturas</li>

          </ul>

        </div>


      </div>

      <div className="border-t border-gray-800 py-6 text-center text-sm text-gray-500">

        © 2026 Sigmatik. Todos los derechos reservados.

      </div>

    </footer>
  );
}
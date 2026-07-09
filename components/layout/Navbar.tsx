import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="mx-auto flex max-w-7xl items-center justify-between px-8 py-4">
      <div className="flex items-center gap-3">
        <Image
            src="/logo.png"
            alt="Sigmatik"
            width={70}
            height={70}
        />

        <h1 className="text-2xl font-bold">Sigmatik</h1>
      </div>

      <div className="flex gap-8">
        <a href="#">Inicio</a>
        <a href="#">Cursos</a>
        <a href="#">Nosotros</a>
        <a href="#">Contacto</a>
      </div>

      <button className="rounded-xl bg-blue-600 px-5 py-3 text-white transition hover:bg-blue-700">
        Inscribirme
      </button>
    </nav>
  );
}
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-4 py-4 md:px-8 md:py-6">
      <div className="flex items-center gap-3">
        <Image
            src="/logo.png"
            alt="Sigmatik"
            width={70}
            height={70}
        />

        <h1 className="text-xl font-bold md:text-2xl">
          Sigmatik
        </h1>
      </div>

      <div className="hidden gap-8 md:flex">
        <a href="#">Inicio</a>
        <a href="#courses">Cursos</a>
        <a href="#methodology">Metodología</a>
        <a href="#contact">Contacto</a>
      </div>

      <a
        href="https://wa.me/522225692586?text=Hola,%20me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n%20sobre%20los%20cursos%20de%20preparaci%C3%B3n%20de%20Sigmatik."
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-xl bg-blue-600 px-3 py-2 text-sm text-white transition hover:bg-blue-700 md:px-5 md:py-3 md:text-base"
      >
        Inscribirme
      </a>
    </nav>
  );
}
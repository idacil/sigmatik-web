import Navbar from "../components/layout/Navbar";
import Hero from "../components/sections/Hero";
import Stats from "../components/sections/Stats";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Stats />

      <section className="flex h-[80vh] items-center justify-center">
        <h1 className="text-6xl font-bold">
          Bienvenido a Sigmatik 🚀
        </h1>
      </section>
    </main>
  );
}
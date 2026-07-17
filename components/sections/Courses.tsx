import { courses } from "@/data/courses";
import CourseCard from "../ui/CourseCard";

export default function Courses() {
  return (
    <section
      id="courses"
      className="mx-auto max-w-7xl px-8 py-24"
    >
      <div className="mb-12 text-center">
        <p className="mb-2 font-semibold text-blue-500">
          Oferta académica
        </p>

        <h2 className="text-5xl font-bold">
          Encuentra el curso ideal para ti
        </h2>

        <p className="mt-4 text-lg text-gray-400">
          Contamos con cursos especializados para cada área de la BUAP.
        </p>

      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </section>
  );
}
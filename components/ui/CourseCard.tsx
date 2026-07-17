type Course = {
  id: string;
  title: string;
  icon: string;
  duration: string;
  modalities: string[];
  subjects?: string[];
  commonSubjects?: string[];
  specialtySubjects?: string[];
};

type CourseCardProps = {
  course: Course;
};

export default function CourseCard({ course }: CourseCardProps) {
  const allSubjects = [
    ...(course.subjects || []),
    ...(course.commonSubjects || []),
    ...(course.specialtySubjects || []),
  ];

  return (
    <div className="flex h-full flex-col rounded-3xl border border-blue-900 bg-gradient-to-br from-slate-900 to-black p-6 transition duration-300 hover:-translate-y-2 hover:scale-[1.02]">
      
      <div className="mb-4 text-5xl">{course.icon}</div>
      <h3 className="mb-3 text-2xl font-bold">{course.title}</h3>

      <p className="mb-4 text-sm text-gray-400">
        {course.duration}
      </p>

      <div className="mb-5 flex gap-2">
        {course.modalities.map((modality) => (
          <span
            key={modality}
            className="rounded-full bg-blue-600 px-3 py-1 text-sm"
          >
            {modality}
          </span>
        ))}
      </div>

      <ul className="mb-3 space-y-2 text-gray-300">
        {allSubjects.map((subject) => (
          <li key={subject}>✓ {subject}</li>
        ))}
      </ul>
        
      <button className="mt-auto
        w-full
        rounded-xl
        border
        border-blue-500
        bg-transparent
        px-4
        py-3
        text-blue-400
        transition
        hover:bg-blue-500
        hover:text-white">
        Más información
      </button>
    </div>
  );
}